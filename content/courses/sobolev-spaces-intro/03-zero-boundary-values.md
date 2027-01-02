---
title: 경계에서 0 인 원소와 부등식
summary: 경계에서 0 이라는 말을 시험함수의 폐포로 정의하고, 그런 원소를 알아보는 방법과 원소의 크기를 약한 기울기로 누르는 부등식을 증명한다.
concepts: [sobolev-space-h1-zero, zero-extension-and-zero-on-a-ball, vanishing-boundary-values-criterion, positive-part-in-h1, poincare-friedrichs-inequality, poincare-wirtinger-inequality-on-a-box, logarithmic-cutoffs-at-a-point]
---

경계에서 $0$인 해를 찾으려면 먼저 "경계에서 $0$"이 무슨 뜻인지 정해야 합니다. $\mathbf{H}^1(\Omega)$의 원소는 함수가 아니어서 경계의 점에서 값을 읽을 수 없습니다. [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]은 이 문제를 돌아갑니다. 경계 가까이에서 $0$인 시험함수들을 모으고, 도함수까지 가깝게 그것으로 어림할 수 있는 원소를 경계에서 $0$이라고 부릅니다. 이 단원부터 $\Omega$는 대체로 유계입니다. 유계가 아니어도 되는 곳은 항목에 적습니다.

정의만으로는 주어진 원소가 이 공간에 드는지 알기 어렵습니다. 다음 세 항목이 알아보는 방법을 줍니다. [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]는 바깥으로 $0$을 채워도 괜찮다는 것과, 공 모양의 구멍을 잘라 낸 영역의 공간이 그 공 위에서 $0$인 원소의 공간과 같다는 것을 보입니다. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]는 연속함수에서는 경계의 값을 보기만 하면 된다고 말합니다. 경계가 얼마나 거친지는 묻지 않습니다. [[positive-part-in-h1|양의 부분과 절댓값]]은 음수를 $0$으로 잘라도 공간을 벗어나지 않는다는 것과, 경계에서 $0$인 원소 아래에 눌린 원소도 경계에서 $0$이라는 것을 보입니다.

그다음 두 항목은 크기를 잽니다. [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]은 경계에서 $0$인 원소의 크기를 약한 기울기로 누릅니다. 유계 영역에서는 기울기의 내적만으로 힐베르트 공간이 된다는 것이 여기서 나오고, 다음 단원에서 해의 존재를 증명할 때 바로 이것을 씁니다. [[poincare-wirtinger-inequality-on-a-box|상자 위의 푸앵카레–비르팅거 부등식]]은 경계에 관한 가정 대신 평균을 뺍니다. 두 부등식의 상수에는 모두 $\pi$가 나오고, 하나는 사인이, 다른 하나는 코사인이 등호를 줍니다.

마지막 항목은 정의에 숨어 있던 것을 드러냅니다. [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]에 의하면 차원이 $2$ 이상일 때 영역에서 점 하나를 빼도 $\mathbf{H}^1_0$은 그대로입니다. 그 점은 이제 경계의 점이지만, 경계에서 $0$이라는 말은 그 점을 보지 못합니다. 한 변수에서는 봅니다.
