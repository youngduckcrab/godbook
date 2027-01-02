---
title: 비선형 슈뢰딩거 방정식
summary: "파동의 세기가 퍼텐셜의 자리에 들어간 슈뢰딩거 방정식을 다룬다. 짧은 시각의 해를 만들고, 보존되는 질량과 에너지로 해가 모든 시각에 있는 경우와 유한한 시각에 폭발하는 경우를 가른다. 그 사이에 모양이 변하지 않는 솔리톤을 찾고, 질량이 한 점에 모이는 해를 식으로 적는다."
concepts:
  - local-existence-for-the-nonlinear-schrodinger-equation
  - conservation-laws-of-the-nonlinear-schrodinger-equation
  - sharp-sextic-gagliardo-nirenberg-inequality
  - global-solutions-of-the-nonlinear-schrodinger-equation
  - solitons-of-the-nonlinear-schrodinger-equation
  - virial-identity-and-blow-up
  - pseudo-conformal-transformation
  - modulational-instability-of-plane-waves
---

지금까지 퍼텐셜은 밖에서 주어졌습니다. 이 단원에서는 파동이 스스로 퍼텐셜을 만듭니다. 유리 섬유를 지나는 센 빛은 지나는 곳의 굴절률을 바꾸고, 바뀐 굴절률이 다시 빛의 길을 바꿉니다. 아주 차가운 원자 구름에서는 원자 하나가 나머지 모두가 만드는 평균의 힘을 느낍니다. 이런 일을 가장 간단하게 적은 것이
$$
i\partial_tu = -\frac12\operatorname{lap}u + \kappa|u|^{2\sigma}u
$$
입니다. $\kappa < 0$이면 파동이 스스로 모이려 하고 $\kappa > 0$이면 서로 밀어냅니다.

방정식이 더는 선형이 아니므로 해를 더해도 해가 되지 않습니다. 고유함수로 펼치거나 전파핵으로 적분하는 앞 단원들의 방법을 곧바로 쓸 수 없습니다. 그 대신 두 가지를 씁니다. 짧은 시각 동안은 비선형항을 작은 되먹임으로 다루고, 긴 시각에는 변하지 않는 양으로 해를 붙듭니다.

[[local-existence-for-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 짧은 시각의 해]]가 첫 단계입니다. 처음값이 충분히 매끄러우면 해가 하나 있고, 해가 끝난다면 노름이 발산하기 때문입니다. 이 단원의 나머지는 모두 이 양자택일을 두고 어느 쪽인지 묻는 일입니다.

답을 정하는 것은 [[conservation-laws-of-the-nonlinear-schrodinger-equation|보존 법칙]]입니다. 질량, 에너지, 운동량이 변하지 않습니다. 모이는 쪽에서는 에너지의 한 항이 음수이므로, 그 항이 운동에너지에 비해 얼마나 클 수 있는지를 알아야 합니다. [[sharp-sextic-gagliardo-nirenberg-inequality|여섯제곱 가글리아르도–니런버그 부등식]]은 둘이 꼭 비기는 경우의 정확한 상수를 줍니다.

이 둘을 합치면 [[global-solutions-of-the-nonlinear-schrodinger-equation|모든 시각의 해]]를 얻습니다. 흩어지는 쪽이거나, 거듭제곱이 작거나, 처음값이 작을 때입니다. 여기서 $n\sigma$와 $2$의 비교가 나타나는데, 이 단원을 읽는 동안 늘 기억할 수입니다.

모이는 힘과 퍼지는 성질이 정확히 비기면 모양이 변하지 않는 해가 생깁니다. [[solitons-of-the-nonlinear-schrodinger-equation|솔리톤]]은 1차원에서 그런 해를 모두 찾습니다. 비기지 않고 모이는 힘이 이기면 해는 유한한 시각에 끝납니다. [[virial-identity-and-blow-up|비리얼 등식과 폭발]]은 질량이 퍼진 정도를 시간으로 두 번 미분하여 그것을 증명합니다. 무엇이 일어나는지는 [[pseudo-conformal-transformation|유사등각 변환]]이 보여 줍니다. 솔리톤에 렌즈를 대면 질량 전부가 한 점에 모이는 해가 식으로 나옵니다. 앞에서 구한 질량의 문턱이 더 올릴 수 없는 값이었다는 것도 이 해가 알려 줍니다.

마지막으로 [[modulational-instability-of-plane-waves|평면파의 변조 불안정]]은 처음부터 고르게 퍼져 있는 파동을 봅니다. 이런 해는 앞의 정리들이 다루는 공간에 들지 않지만, 작은 흔들림을 얹어 선형화하면 정확히 풀립니다. 모이는 쪽에서는 성긴 무늬가 자랍니다.

다음 표가 모이는 쪽($\kappa < 0$)에서 이 단원이 증명하는 것입니다. 처음값은 $n = 1$이면 $\mathbf{H}^1$, $n = 2$이면 $\mathbf{H}^2$의 원소이고, 폭발의 줄에서는 $\lVert x \rVert u_0$도 제곱적분가능하다고 가정합니다.

| 경우 | 모든 시각의 해 | 폭발 |
|---|---|---|
| $n = 1$, $\sigma = 1$ | 언제나 | 없음 |
| $n = 1$, $\sigma = 2$ | 질량이 문턱보다 작을 때 | 에너지가 음수일 때 |
| $n = 1$, $\sigma \ge 3$ | 질량과 미분의 곱이 작을 때 | 에너지가 음수일 때 |
| $n = 2$, $\sigma = 1$ | 질량이 $2/\lvert\kappa\rvert$보다 작을 때 | 에너지가 음수일 때 |

증명하지 않은 것도 적어 둡니다. 2차원과 3차원에서 처음값이 $\mathbf{H}^1$의 원소이기만 할 때의 해, 3차원의 흩어지는 방정식의 모든 시각의 해, 2차원의 가장 좋은 질량의 문턱, 오랜 시간 뒤의 산란, 솔리톤의 안정성은 다루지 않습니다. 앞의 둘과 산란에는 시간과 공간에서 함께 잰 어림이 필요하고, 그것은 이 강의의 범위 밖입니다.

처음 읽을 때는 첫 항목의 증명을 대강 보고, 보존 법칙과 솔리톤의 예를 먼저 익힌 다음 폭발로 가도 좋습니다. 어느 항목에서든 크기를 바꾸는 대칭에서 무엇이 변하고 무엇이 변하지 않는지를 확인하면 식을 외우지 않아도 됩니다.
