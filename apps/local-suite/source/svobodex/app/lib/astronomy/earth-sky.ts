import {
  Body,
  GeoVector,
  Illumination,
  MoonPhase,
  RotateVector,
  Rotation_EQJ_EQD,
  SiderealTime,
  type Vector,
} from "astronomy-engine";

const DEGREES_TO_RADIANS = Math.PI / 180;
const RADIANS_TO_DEGREES = 180 / Math.PI;

export type UnitVector3 = Readonly<{
  x: number;
  y: number;
  z: number;
}>;

export type EarthFixedBodyPosition = Readonly<{
  /** Unit vector in Earth-fixed axes: x = 0E, y = 90E, z = north. */
  vector: UnitVector3;
  latitudeDeg: number;
  longitudeDeg: number;
}>;

export type MoonStatus = EarthFixedBodyPosition &
  Readonly<{
    phaseAngleDeg: number;
    illuminatedFraction: number;
    phaseName: string;
  }>;

export type EarthSkyState = Readonly<{
  calculatedAt: Date;
  sun: EarthFixedBodyPosition;
  moon: MoonStatus | null;
}>;

function normalizeLongitude(longitudeDeg: number) {
  return ((longitudeDeg + 540) % 360) - 180;
}

function normalize(vector: UnitVector3): UnitVector3 {
  const length = Math.hypot(vector.x, vector.y, vector.z);
  if (!Number.isFinite(length) || length === 0) {
    throw new RangeError("Cannot normalize a zero-length celestial vector.");
  }

  return {
    x: vector.x / length,
    y: vector.y / length,
    z: vector.z / length,
  };
}

/**
 * Converts an Astronomy Engine J2000 mean-equator vector into an Earth-fixed
 * direction for the same instant.
 *
 * Astronomy Engine first supplies EQJ coordinates. Rotation_EQJ_EQD applies
 * precession and nutation for the date; Greenwich apparent sidereal time then
 * rotates the of-date vector from inertial equatorial axes into terrestrial
 * axes. East-positive longitude follows atan2(y, x).
 */
export function equatorialVectorToEarthFixed(
  vectorEqj: Vector,
  date: Date,
): EarthFixedBodyPosition {
  const vectorEqd = RotateVector(Rotation_EQJ_EQD(date), vectorEqj);
  const siderealAngle = SiderealTime(date) * 15 * DEGREES_TO_RADIANS;
  const cosine = Math.cos(siderealAngle);
  const sine = Math.sin(siderealAngle);

  // Rotate by -GAST about the terrestrial north pole.
  const vector = normalize({
    x: cosine * vectorEqd.x + sine * vectorEqd.y,
    y: -sine * vectorEqd.x + cosine * vectorEqd.y,
    z: vectorEqd.z,
  });

  return {
    vector,
    latitudeDeg: Math.asin(vector.z) * RADIANS_TO_DEGREES,
    longitudeDeg: normalizeLongitude(
      Math.atan2(vector.y, vector.x) * RADIANS_TO_DEGREES,
    ),
  };
}

export function latitudeLongitudeToEarthFixed(
  latitudeDeg: number,
  longitudeDeg: number,
): UnitVector3 {
  const latitude = latitudeDeg * DEGREES_TO_RADIANS;
  const longitude = longitudeDeg * DEGREES_TO_RADIANS;
  const latitudeCosine = Math.cos(latitude);

  return {
    x: latitudeCosine * Math.cos(longitude),
    y: latitudeCosine * Math.sin(longitude),
    z: Math.sin(latitude),
  };
}

export function moonPhaseName(phaseAngleDeg: number) {
  const phase = ((phaseAngleDeg % 360) + 360) % 360;

  if (phase < 22.5 || phase >= 337.5) return "New Moon";
  if (phase < 67.5) return "Waxing Crescent";
  if (phase < 112.5) return "First Quarter";
  if (phase < 157.5) return "Waxing Gibbous";
  if (phase < 202.5) return "Full Moon";
  if (phase < 247.5) return "Waning Gibbous";
  if (phase < 292.5) return "Third Quarter";
  return "Waning Crescent";
}

/**
 * Calculates the geocentric Sun and Moon directions at a real UTC instant.
 * Moon data is intentionally nullable so the primary live-Earth experience
 * remains usable if a future astronomy-library/browser edge case affects only
 * lunar calculations.
 */
export function calculateEarthSkyState(date = new Date()): EarthSkyState {
  if (!Number.isFinite(date.getTime())) {
    throw new RangeError("A valid date is required for astronomy calculations.");
  }

  const sun = equatorialVectorToEarthFixed(
    GeoVector(Body.Sun, date, true),
    date,
  );

  let moon: MoonStatus | null = null;
  try {
    const moonPosition = equatorialVectorToEarthFixed(
      GeoVector(Body.Moon, date, true),
      date,
    );
    const phaseAngleDeg = MoonPhase(date);
    const illuminatedFraction = Illumination(Body.Moon, date).phase_fraction;

    moon = {
      ...moonPosition,
      phaseAngleDeg,
      illuminatedFraction,
      phaseName: moonPhaseName(phaseAngleDeg),
    };
  } catch {
    // The Moon is an enhancement; the scientifically aligned Sun/terminator
    // must remain available even if a lunar calculation unexpectedly fails.
  }

  return {
    calculatedAt: new Date(date.getTime()),
    sun,
    moon,
  };
}
