
// ini adalah validate yang kita buat sendiri
// yang dia itu mereturn lagi fungsi yang isinya itu 
// mengedata yan masuk di req.body
// dengna fungsi validate joi
export const validate = (schema, property = 'body') => {
  return (req, res, next) => {

    // nah, ini mah fungsi validate dari joi
    const { error, value } = schema.validate(req[property], {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const errors = error.details.map((detail) => ({
        field: detail.path.join('.'),
        message: detail.message,
      }));

      return res.status(400).json({
        message: 'Validation failed',
        code: 'VALIDATION_ERROR',
        errors,
      });
    }

    req[property] = value;
    next();
  };
};