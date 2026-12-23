---
title: 여러 함수의 엔트로피와 상대 엔트로피
summary: 함수가 여럿일 때의 결합 엔트로피와 조건부 엔트로피를 정의하고 둘을 잇는 연쇄 법칙을 증명한다. 두 분포를 비교하는 상대 엔트로피가 0 이상이라는 깁스 부등식에서 상호정보량, 조건을 걸면 엔트로피가 커지지 않는다는 것, 강한 준가법성을 차례로 얻는다.
concepts:
  - joint-and-conditional-entropy
  - chain-rule-for-entropy
  - relative-entropy
  - log-sum-inequality
  - mutual-information
  - conditioning-reduces-entropy
  - conditional-mutual-information
---

앞 단원에서는 분포 하나의 엔트로피를 다루었습니다. 이 단원에서는 한 확률공간 위에 함수가 둘 이상 있을 때를 봅니다. 하나를 알면 다른 하나에 대해 얼마나 알게 되는지가 물음입니다. 이산 확률 강의의 [[conditional-probability|조건부 확률]]과 [[joint-distribution|결합분포]], [[independent-random-variables|독립]]을 씁니다.

[[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]는 정의를 세웁니다. 두 함수를 쌍으로 묶어 한 함수로 보면 결합 엔트로피가 되고, $Y$의 값을 들은 뒤에 $X$에 남은 엔트로피를 평균하면 조건부 엔트로피가 됩니다. 확률이 $0$인 조건은 평균에서 뺍니다. 두 개념을 잇는 것이 [[chain-rule-for-entropy|엔트로피의 연쇄 법칙]]입니다. 함께 알아내는 데 드는 양은, 하나를 먼저 알아내는 양에 나머지를 마저 알아내는 양을 더한 것입니다.

여기까지는 등식이 중심이고, 다음은 부등식입니다. [[relative-entropy|상대 엔트로피]]는 분포 $q$를 믿고 있는데 실제 분포가 $p$일 때 치르는 값을 재는 수입니다. 이 수가 $0$ 이상이고 두 분포가 같을 때만 $0$이라는 깁스 부등식에서 뒤에 나오는 부등식들이 모두 나옵니다. 앞 단원의 $\operatorname{nlog}(x) \le -x \ln y + (y - x)$를 더하면 바로 나옵니다. [[log-sum-inequality|로그합 부등식]]은 합이 $1$이 아닌 함수에도 쓸 수 있게 고친 꼴입니다.

[[mutual-information|상호정보량]]은 $\operatorname{H}(X) + \operatorname{H}(Y) - \operatorname{H}(X, Y)$입니다. 이 수는 결합분포가 "둘이 독립이라면 이랬을" 분포에서 얼마나 떨어져 있는지를 잰 상대 엔트로피와 같습니다. 그래서 $0$ 이상이고, $0$인 것은 정확히 독립일 때입니다. 이것을 조건부 엔트로피로 옮겨 적으면 [[conditioning-reduces-entropy|조건을 걸면 엔트로피는 커지지 않는다]]가 됩니다. 어떤 소식 하나를 들었을 때는 엔트로피가 커질 수도 있지만, 소식 전체에 대한 평균은 커지지 않습니다.

마지막으로 셋째 함수를 넣습니다. [[conditional-mutual-information|조건부 상호정보량과 강한 준가법성]]은 $Z$를 이미 아는 사람에게 $Y$가 $X$에 대해 더 알려 주는 양을 다룹니다. $z$마다 확률공간을 바꾸어 상호정보량을 구하고 평균하면 되므로 이것도 $0$ 이상입니다. 다만 조건을 건 상호정보량은 원래의 상호정보량보다 클 수도 작을 수도 있습니다. 엔트로피에서 되던 말이 상호정보량에서도 된다고 넘겨짚지 않도록 두 반례를 함께 실었습니다.
