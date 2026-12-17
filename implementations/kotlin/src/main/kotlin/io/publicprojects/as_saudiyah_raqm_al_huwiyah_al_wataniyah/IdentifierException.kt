package io.publicprojects.as_saudiyah_raqm_al_huwiyah_al_wataniyah

/**
 * Thrown by [AsSaudiyahRaqmAlHuwiyahAlWataniyah.parse] for a value that [AsSaudiyahRaqmAlHuwiyahAlWataniyah.validate] rejects. Its [kind] names the rule
 * broken and its message is that rule's [ErrorKind.description]; neither contains any part of the
 * input, so it is safe to log.
 *
 * @property kind The rule the value broke.
 */
class IdentifierException(val kind: ErrorKind) : IllegalArgumentException(kind.description)
