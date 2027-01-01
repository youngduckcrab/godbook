---
title: 전자기장
summary: 전기장과 자기장을 시공간의 2-형식 하나로 묶고 맥스웰 방정식을 외미분 두 식으로 적는다. 로런츠 변환이 해를 해로 보낸다는 것과 움직이는 이가 재는 장의 식, 누구에게나 같은 두 수를 얻는다. 이어서 평면파, 장 속을 움직이는 전하, 움직이는 전하가 만드는 장을 계산한다.
concepts:
  - electromagnetic-field
  - maxwell-equations
  - lorentz-invariance-of-maxwell-equations
  - transformation-of-electric-and-magnetic-fields
  - electromagnetic-field-invariants
  - electromagnetic-potential-and-plane-waves
  - lorentz-force-equation
  - charge-in-a-constant-electromagnetic-field
  - field-of-a-uniformly-moving-charge
---

이 단원에서는 공간의 차원을 $3$으로 둡니다. 전기장과 자기장은 보통 공간의 벡터장 둘로 배웁니다. 시공간에서 보면 둘은 [[electromagnetic-field|2-형식 하나]]의 여섯 계수를 시간이 든 것 셋과 들지 않은 것 셋으로 나눈 것입니다. 어느 방향을 시간 축으로 잡는지에 따라 나누는 방법이 달라지므로, 한 사람이 전기장만 재는 곳에서 다른 사람은 자기장도 잴 수 있습니다.

[[maxwell-equations|맥스웰 방정식]]도 이 2-형식으로 적으면 두 줄입니다. 발산과 컬로 된 네 방정식과 같은 말이라는 것을 부호까지 확인하고, 전하의 보존과 파동방정식을 끌어냅니다. 방정식 자체는 물리의 법칙이므로 증명하지 않고 정의로 둡니다.

두 줄로 적은 보람은 [[lorentz-invariance-of-maxwell-equations|로런츠 불변성]]에서 드러납니다. 외미분은 당김과 순서를 바꿀 수 있으므로, 살필 것은 전기장과 자기장의 자리를 바꾸는 별 연산뿐입니다. 시간이나 공간을 뒤집는 변환도 함께 다룹니다. 이어서 [[transformation-of-electric-and-magnetic-fields|전기장과 자기장의 변환]]에서 움직이는 이가 재는 두 장을 식으로 적습니다.

부호가 많은 단원입니다. $\mathbf{v} = (\frac{3}{5}, 0, 0)$, $\gamma = \frac{5}{4}$를 넣어 한 번 손으로 계산해 두면 다른 책의 식과 견줄 때 어디에서 부호가 갈라지는지 쉽게 찾을 수 있습니다. 미분형식의 외미분과 당김, $\mathbb{R}^3$의 외적과 발산, 컬을 배웠다고 가정합니다.

재는 이에 따라 장이 달라진다면, 달라지지 않는 것은 무엇일까요? [[electromagnetic-field-invariants|전자기장의 불변량과 표준꼴]]에서 답은 두 수입니다. 전기장과 자기장의 길이의 제곱의 차, 그리고 두 장의 내적입니다. 장이 $0$이 아니면 이 두 수만 보고 전기장이나 자기장을 없애는 관찰자가 있는지 바로 알 수 있습니다. 4단원에서 만든 $2 \times 2$ 복소 행렬이 여기서 다시 쓰입니다.

[[electromagnetic-potential-and-plane-waves|퍼텐셜과 평면파]]에서는 장을 1-형식의 외미분으로 적고, 전하도 전류도 없는 곳을 빛의 빠르기로 나아가는 해를 만듭니다. 3단원에서 빛꼴 벡터로 얻은 도플러 효과와 광행차가 장의 식에서 다시 나옵니다.

다음 둘은 장 속의 입자를 다룹니다. [[lorentz-force-equation|로런츠 힘과 대전 입자의 운동]]은 힘의 법칙을 4-속도의 미분방정식으로 적습니다. 이것도 법칙이므로 정의로 둡니다. 장은 미리 주어진 것으로 보고, 입자가 스스로 만든 장이 자신에게 주는 영향은 다루지 않습니다. 장이 시각과 위치에 따라 변하지 않으면 방정식이 끝까지 풀립니다. [[charge-in-a-constant-electromagnetic-field|일정한 전자기장 속의 전하]]에서 등가속도 운동과 나선, 두 장이 직교할 때의 표류를 봅니다. 앞에서 찾은 불변량이 어느 경우인지를 가려 줍니다.

마지막으로 [[field-of-a-uniformly-moving-charge|등속으로 움직이는 전하의 장]]을 구합니다. 가만히 있는 전하의 역제곱 전기장을 로런츠 변환으로 옮기기만 하면 됩니다. 전하가 있는 곳에서는 장을 정의하지 않고, 그곳을 뺀 열린집합에서만 말합니다.

뒤의 다섯 항목에서는 이 강의의 앞 단원 말고도 미분형식의 푸앵카레 보조정리, 연립 미분방정식의 해의 존재와 유일, 행렬 지수를 씁니다. 처음 읽을 때에는 불변량의 증명을 건너뛰고 진술만 가지고 나아가도 됩니다.
