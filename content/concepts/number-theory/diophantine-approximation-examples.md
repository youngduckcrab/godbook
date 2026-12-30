---
title: 디오판토스 근사의 예
title_en: Examples of Diophantine Approximation
aliases: [동시 근사의 예, 두 제곱근의 동시 근사, 제곱근 두 개의 일차독립, examples of simultaneous approximation]
kind: proposition
field: number-theory
msc: ["11J13", "11J20"]
level: undergrad
summary: "1, √a, √b 가 유리수체 위에서 일차독립인 것은 a, b, ab 가 모두 제곱수가 아닌 것과 같다. √2 와 √3 에서는 크로네커 근사 정리의 q 를 하나 찾아 부등식을 확인하고, √2 와 √8 에서는 가까이 갈 수 없는 목표를 보인다."
proof: full
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, power-of-a-real-number, rational-and-irrational-numbers, rational-numbers-field, extension-field, span-and-independence-over-a-field, irrationality-of-square-root-of-nonsquare, dense-orbits-of-irrational-rotations, averages-of-trigonometric-products, kronecker-approximation-theorem]
sources:
  - ref: isabelle-hol-plane-topology
    loc: "Kronecker_thm_2, Kronecker_Approximation_Theorem.thy:1173"
    checked: original
    note: "이 예들이 가정을 확인하는 정리이다. 예로 고른 수와 계산은 이 사이트가 정했다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
제곱근은 [[square-root-exists|제곱근의 존재]], 제곱수는 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]], 절댓값은 [[absolute-value|절댓값]]의 것이다. $\mathbb{R}$를 $\mathbb{Q}$ 위의 벡터공간으로 보는 것은 [[extension-field|확대체]]의 (1)의 (i), 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이다.

1. (제곱근 두 개) $a$, $b$가 자연수이면, 열 $1, \sqrt{a}, \sqrt{b}$가 $\mathbb{Q}$ 위에서 일차독립인 것은 정확히 $a$, $b$, $ab$가 모두 제곱수가 아닐 때이다. 특히 $1, \sqrt{2}, \sqrt{3}$은 $\mathbb{Q}$ 위에서 일차독립이다.
2. (가까이 간 $q$ 하나) 다음 두 부등식이 성립한다.
   $$
   \begin{aligned}
   |165\sqrt{2} - 233 - 0.3| &< 0.05, \\
   |165\sqrt{3} - 285 - 0.8| &< 0.05
   \end{aligned}
   $$
3. (가까이 갈 수 없는 목표) 모든 정수 $q$, $p_1$, $p_2$에 대하여 두 수
   $$
   |q\sqrt{2} - p_1|, \quad \Bigl|q\sqrt{8} - p_2 - \frac{1}{2}\Bigr|
   $$
   가운데 적어도 하나는 $\frac{1}{6}$ 이상이다.
:::

:::english
Square roots, perfect squares and absolute values are as in the corresponding entries. $\mathbb{R}$ is regarded as a vector space over $\mathbb{Q}$, and linear independence is meant in that vector space.

1. (Two square roots) If $a$ and $b$ are natural numbers, the sequence $1, \sqrt{a}, \sqrt{b}$ is linearly independent over $\mathbb{Q}$ if and only if none of $a$, $b$, $ab$ is a perfect square. In particular $1, \sqrt{2}, \sqrt{3}$ is linearly independent over $\mathbb{Q}$.
2. (One $q$ that comes close) The following two inequalities hold.
   $$
   \begin{aligned}
   |165\sqrt{2} - 233 - 0.3| &< 0.05, \\
   |165\sqrt{3} - 285 - 0.8| &< 0.05
   \end{aligned}
   $$
3. (A target that cannot be approached) For all integers $q$, $p_1$, $p_2$, at least one of the two numbers
   $$
   |q\sqrt{2} - p_1|, \quad \Bigl|q\sqrt{8} - p_2 - \frac{1}{2}\Bigr|
   $$
   is at least $\frac{1}{6}$.
:::

## 직관

[[kronecker-approximation-theorem|크로네커 근사 정리]]를 쓰려면 $1, \theta_1, \dots, \theta_n$이 $\mathbb{Q}$ 위에서 일차독립인지 알아야 합니다. (1)은 제곱근 두 개일 때 이것을 자연수 세 개가 제곱수인지로 바꿉니다. $\sqrt{a}$와 $\sqrt{b}$가 각각 무리수인 것만으로는 모자라고, $ab$도 보아야 합니다.

$\sqrt{2}$와 $\sqrt{8}$이 $ab$가 말썽인 경우입니다. 둘 다 무리수이지만 $2 \cdot 8 = 16$은 제곱수이고, 실제로 $\sqrt{8} = 2\sqrt{2}$입니다. $q\sqrt{2}$가 정수에 가까우면 그 두 배인 $q\sqrt{8}$도 정수에 가까우므로, 정수에서 가장 먼 $\frac{1}{2}$에는 갈 수 없습니다.

정리는 $q$가 있다는 것만 말하고 어디 있는지는 말하지 않습니다. (2)의 $165$는 $1$부터 차례로 계산하여 찾은 것입니다.

## 증명

:::idea
(1)은 일차관계 $k + m_1\sqrt{a} + m_2\sqrt{b} = 0$에서 $m_1\sqrt{a}$를 한쪽으로 옮겨 제곱합니다. (3)은 두 수에서 $2$배와 뺄셈으로 $\sqrt{2}$를 지웁니다.
:::

:::hint
(2)는 $165\sqrt{2}$의 제곱 $54450$을 유한소수의 제곱 사이에 끼우면 됩니다.
:::

:::proof
**1의 증명.** 제곱수라는 말과 제곱근이 유리수인 것의 관계는 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)이다. 자연수의 제곱근은 그 수가 제곱수가 아니면 무리수이고, 제곱수이면 정수이다.

$a$, $b$, $ab$가 모두 제곱수가 아니라 하자. [[averages-of-trigonometric-products|코사인 곱의 평균]]의 (1)에 의해, 정수 $k$, $m_1$, $m_2$에 대하여 $m_1\sqrt{a} + m_2\sqrt{b} = k$이면 $m_1 = m_2 = 0$임을 보이면 된다. $m_1\sqrt{a} = k - m_2\sqrt{b}$를 제곱하면
$$
m_1^2a = k^2 - 2km_2\sqrt{b} + m_2^2b
$$
이다. $\sqrt{b}$는 무리수이므로 $km_2 = 0$이다. $m_2 = 0$이면 $m_1\sqrt{a} = k$이고 $\sqrt{a}$가 무리수이므로 $m_1 = 0$이다. $m_2 \ne 0$이면 $k = 0$이고 $m_1\sqrt{a} = -m_2\sqrt{b} \ne 0$이므로 $m_1 \ne 0$이다. 양변에 $\sqrt{b}$를 곱하면 $m_1\sqrt{ab} = -m_2b$이므로 $\sqrt{ab} = -\frac{m_2b}{m_1}$는 유리수이다. 이것은 $ab$가 제곱수가 아니라는 것에 어긋난다.

거꾸로 $a$가 제곱수이면 $\sqrt{a}$는 정수이므로 $\sqrt{a} \cdot 1 - 1 \cdot \sqrt{a} + 0 \cdot \sqrt{b} = 0$이 일차관계이고, $b$가 제곱수일 때도 같다. $ab$가 제곱수이면 $\sqrt{ab}$는 정수이고
$$
b\sqrt{a} - \sqrt{ab}\,\sqrt{b} = b\sqrt{a} - b\sqrt{a} = 0
$$
이며 $b \ne 0$이다. 세 경우 모두 일차독립이 아니다.

$2$, $3$, $6$은 제곱수가 아니므로 마지막 문장을 얻는다.

**2의 증명.** $(165\sqrt{2})^2 = 54450$이고 $233.3^2 = 54428.89$, $233.35^2 = 54452.2225$이므로 $233.3 < 165\sqrt{2} < 233.35$이다. $(165\sqrt{3})^2 = 81675$이고 $285.75^2 = 81653.0625$, $285.8^2 = 81681.64$이므로 $285.75 < 165\sqrt{3} < 285.8$이다. 두 부등식이 따라 나온다.

**3의 증명.** $\sqrt{8} = 2\sqrt{2}$이다. $u = q\sqrt{2} - p_1$, $v = q\sqrt{8} - p_2 - \frac{1}{2}$이라 하면
$$
2u - v = p_2 - 2p_1 + \frac{1}{2}
$$
이다. 오른쪽은 정수에 $\frac{1}{2}$을 더한 수이므로 $\frac{1}{2} \le |2u - v| \le 2|u| + |v|$이다. $|u|$와 $|v|$가 모두 $\frac{1}{6}$보다 작으면 오른쪽이 $\frac{1}{2}$보다 작아 모순이다.
:::

## 예시와 반례

:::example[$165$보다 작은 $q$는 없다]
(2)의 목표 $(0.3, 0.8)$과 오차 $0.05$에서 $q = 1, 2, \dots, 164$를 모두 계산해 보면 두 조건을 함께 만족하는 것이 없습니다. $165$ 다음은 $206$입니다. 한 $q$가 맞을 비율을 $0.1 \times 0.1 = \frac{1}{100}$로 어림하면 $100$ 안팎에서 처음 나올 것을 기대하게 되는데, 실제로도 그 정도 크기입니다.
:::

:::example[(3)의 $\frac{1}{6}$은 더 키울 수 없다]
$\sqrt{2}$는 무리수이므로 [[dense-orbits-of-irrational-rotations|무리수 회전의 조밀한 궤도]]의 (1)에 의해 $q\sqrt{2} - p_1$이 $\frac{1}{6}$에 얼마든지 가까운 $q$, $p_1$이 있습니다. 그때 $p_2 = 2p_1$로 두면 $q\sqrt{8} - p_2 - \frac{1}{2}$은 $\frac{1}{3} - \frac{1}{2} = -\frac{1}{6}$에 가깝습니다. 그래서 두 수가 모두 $\frac{1}{6}$보다 조금 큰 수 이하가 되게 할 수 있습니다.
:::

:::counterexample[$ab$를 빠뜨린 판정]
$a = 2$, $b = 8$은 둘 다 제곱수가 아닙니다. 그래서 $1, \sqrt{2}$와 $1, \sqrt{8}$은 각각 $\mathbb{Q}$ 위에서 일차독립입니다. 그러나 $ab = 16$이 제곱수이므로 $1, \sqrt{2}, \sqrt{8}$은 일차독립이 아니고, 관계는 $2\sqrt{2} - \sqrt{8} = 0$입니다. 둘씩 견주는 것으로는 이 관계를 볼 수 없습니다.
:::

## 확인 질문

:::check[$1, \sqrt{6}, \sqrt{10}$은 $\mathbb{Q}$ 위에서 일차독립인가?]
그렇습니다. $6$과 $10$은 제곱수가 아니고, $60$은 $7^2 = 49$와 $8^2 = 64$ 사이에 있으므로 역시 제곱수가 아닙니다. (1)에 의해 일차독립입니다.
:::

:::check[(3)의 목표 $\frac{1}{2}$을 $0$으로 바꾸면 어떻게 되는가?]
가까이 갈 수 있습니다. $q\sqrt{2}$가 정수 $p_1$에 아주 가까우면 $q\sqrt{8}$은 정수 $2p_1$에 그 두 배의 오차로 가깝습니다. 목표 $(0, 0)$은 관계 $2 \cdot 0 - 0 = 0$을 지키기 때문입니다.
:::
