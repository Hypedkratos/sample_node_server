exports.getMessage = (req, res) => {
  res.json({
    message: "Hello from AWS Elastic Beanstalk API!",
    time: new Date().toISOString(),
  });
};
