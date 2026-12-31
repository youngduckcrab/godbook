---
title: 안정성 판정
summary: 고윳값을 구하지 않고 안정성을 가린다. 랴푸노프 방정식의 해가 양의 정부호인지를 보는 방법과, 특성다항식의 계수로 만든 표나 행렬식의 부호를 보는 방법을 배운다.
concepts:
  - lyapunov-equation
  - lyapunov-equation-with-output
  - argument-change-along-imaginary-axis
  - routh-reduction
  - routh-hurwitz-criterion
  - hurwitz-determinants
  - stability-criterion-examples
---

$x' = Ax$의 모든 해가 $0$으로 가는 것은 $A$의 모든 복소수 고윳값의 실수부가 음수라는 것과 같습니다. 되먹임을 설계하고 나면 닫힌 계의 행렬이 정말 그런지 확인해야 합니다. 그런데 고윳값은 크기가 조금만 커도 손으로 구하기 어렵고, 행렬에 정하지 않은 매개변수가 들어 있으면 더 그렇습니다. 이 단원은 고윳값을 구하지 않고 같은 답을 얻는 두 가지 방법을 다룹니다.

첫째는 행렬을 그대로 쓰는 방법입니다. 해를 따라 줄어드는 이차형식을 찾는 일은 연립일차방정식 하나를 푸는 일이 됩니다. 이것이 [[lyapunov-equation|랴푸노프 방정식]]입니다. 줄어드는 속도를 출력의 크기로 잡으면 [[lyapunov-equation-with-output|출력이 있는 랴푸노프 방정식]]이 되고, 앞에서 배운 검출가능성과 관측가능성이 여기서 안정성을 끌어내는 가정으로 쓰입니다.

둘째는 특성다항식의 계수만 쓰는 방법입니다. 바탕이 되는 사실은 허수축을 따라 올라가며 다항식의 값을 보면 [[argument-change-along-imaginary-axis|편각의 변화]]가 왼쪽 근과 오른쪽 근의 개수를 알려 준다는 것입니다. 이것으로 [[routh-reduction|차수를 하나 줄이는 단계]]가 근의 개수를 어떻게 바꾸는지 셀 수 있고, 그 단계를 되풀이한 것이 [[routh-hurwitz-criterion|루스–후르비츠 판정]]입니다. 같은 판정을 나눗셈 없이 적은 것이 [[hurwitz-determinants|후르비츠 행렬식 판정]]입니다.

마지막 항목은 [[stability-criterion-examples|판정의 예와 한계]]입니다. 이득의 안정한 범위를 구해 보고, 계수가 시간에 따라 변하는 방정식에는 이 판정을 그대로 쓸 수 없다는 것을 예로 확인합니다.

두 방법은 쓰임이 다릅니다. 매개변수가 한두 개 있는 낮은 차수의 문제에는 계수의 판정이 빠릅니다. 랴푸노프 방정식은 차수가 커도 꼴이 같고, 안정하다는 사실과 함께 줄어드는 양까지 주므로 다른 증명의 도구로 쓰기 좋습니다.
