package com.neurotwin.app.dto;

public class SimulatorDeployRequest {
    private Integer lineSpeed;
    private Integer solarMix;
    private Integer simulatedOutput;
    private Double estimatedCo2Tonnes;
    private String machineName;

    public SimulatorDeployRequest() {}

    public Integer getLineSpeed() { return lineSpeed; }
    public void setLineSpeed(Integer lineSpeed) { this.lineSpeed = lineSpeed; }

    public Integer getSolarMix() { return solarMix; }
    public void setSolarMix(Integer solarMix) { this.solarMix = solarMix; }

    public Integer getSimulatedOutput() { return simulatedOutput; }
    public void setSimulatedOutput(Integer simulatedOutput) { this.simulatedOutput = simulatedOutput; }

    public Double getEstimatedCo2Tonnes() { return estimatedCo2Tonnes; }
    public void setEstimatedCo2Tonnes(Double estimatedCo2Tonnes) { this.estimatedCo2Tonnes = estimatedCo2Tonnes; }

    public String getMachineName() { return machineName; }
    public void setMachineName(String machineName) { this.machineName = machineName; }
}
