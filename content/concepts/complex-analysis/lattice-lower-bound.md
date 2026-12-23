---
title: 격자점 mz + n 의 아래 어림
title_en: A Lower Bound for the Lattice Points mz + n
aliases: [격자점의 절댓값의 아래 어림, 정수 쌍의 네모 껍질, lower bound for lattice points, square shells of integer pairs]
kind: lemma
field: complex-analysis
msc: ["11", "30"]
level: undergrad
summary: "z 가 상반평면의 유계이고 실수축에서 떨어진 집합 안을 움직일 때, 모든 정수 m, n 에서 |mz + n| 은 max(|m|, |n|) 의 일정한 양수배 이상이다. 그 배수는 z 에 의존하지 않는다. 따라서 |mz + n| 이 주어진 수 이하인 정수 쌍은 유한 개이고, max(|m|, |n|) = N 인 쌍은 정확히 8N 개이다."
requires: [upper-half-plane, complex-field, modulus-of-complex-number, complex-triangle-inequality, absolute-value, order-properties-of-reals, archimedean-property, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, counting-by-fibres]
proof: full
sources:
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/EisensteinSeries/Summable.lean:88 (r), 93 (r_lower_bound_on_verticalStrip), 130 (r_mul_max_le), 142 (summand_bound), 200–217 (summable_one_div_norm_rpow)"
    checked: original
    note: "출처는 상수를 Im z 와 √(Im z²/|z|²) 가운데 작은 것으로 두고, 세로 띠 위에서 이 상수가 z 에 무관한 양수 이상임을 보인다. 이 항목은 상수를 y₀/(2R) 로 바꾸고 |n| 이 2R|m| 이상인지에 따라 나누는 다른 증명을 쓴다. 200–217 줄은 (3)의 껍질의 원소의 개수로 급수의 수렴을 보이는 자리이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]]의 것이고, 정수와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 복소수의 절댓값은 [[modulus-of-complex-number]], 두 실수의 최대 $\max\{a, b\}$는 [[absolute-value]]의 것이다. 유한집합과 원소의 개수 $|A|$는 [[finite-set]], [[number-of-elements-is-unique]]의 것이다.

1. (아래 어림) $R$이 $1$ 이상인 실수이고 $y_0$이 양의 실수라 하자. 복소수 $z$가 $|z| \le R$이고 $y_0 \le \operatorname{Im} z$이면, 모든 정수 $m$, $n$에서
   $$
   |mz + n| \ge \frac{y_0}{2R} \max\{|m|, |n|\}
   $$
   이다. 특히 $z \in \mathfrak{H}$이고 $(m, n) \ne (0, 0)$이면 $|mz + n| > 0$이다.
2. (유한 개) $R$, $y_0$은 (1)과 같고 $L$이 실수라 하자. $|z| \le R$이고 $y_0 \le \operatorname{Im} z$인 어떤 $z$에서 $|mz + n| \le L$이 되는 정수의 순서쌍 $(m, n)$ 전체의 집합은 유한집합이다. 특히 $z \in \mathfrak{H}$를 정하면 $|mz + n| \le L$인 순서쌍 $(m, n)$은 유한 개이다.
3. (껍질의 개수) $N$이 $0$ 이상인 정수이면 $\max\{|m|, |n|\} \le N$인 정수의 순서쌍 $(m, n)$ 전체의 집합은 원소를 $(2N + 1)^2$개 갖는다. $N \ge 1$이면 $\max\{|m|, |n|\} = N$인 순서쌍 전체의 집합은 원소를 $8N$개 갖는다.
:::

:::english
The upper half-plane $\mathfrak{H}$ is that of the entry on the upper half-plane; the convention of writing integers and real numbers in place of complex numbers is that of the entry on the field of complex numbers; the modulus of a complex number and the maximum $\max\{a, b\}$ of two real numbers are those of the entries on the modulus and the absolute value. Finite sets and the number of elements $|A|$ are those of the entries on finite sets and on the uniqueness of the number of elements.

1. (Lower bound) Let $R$ be a real number with $R \ge 1$ and $y_0$ a positive real number. If a complex number $z$ satisfies $|z| \le R$ and $y_0 \le \operatorname{Im} z$, then for all integers $m$, $n$
   $$
   |mz + n| \ge \frac{y_0}{2R} \max\{|m|, |n|\}.
   $$
   In particular, if $z \in \mathfrak{H}$ and $(m, n) \ne (0, 0)$, then $|mz + n| > 0$.
2. (Finitely many) Let $R$, $y_0$ be as in (1) and $L$ a real number. The set of all ordered pairs $(m, n)$ of integers such that $|mz + n| \le L$ for some $z$ with $|z| \le R$ and $y_0 \le \operatorname{Im} z$ is finite. In particular, for a fixed $z \in \mathfrak{H}$ there are only finitely many pairs $(m, n)$ with $|mz + n| \le L$.
3. (Counting shells) If $N$ is an integer with $N \ge 0$, the set of all ordered pairs $(m, n)$ of integers with $\max\{|m|, |n|\} \le N$ has $(2N + 1)^2$ elements. If $N \ge 1$, the set of all pairs with $\max\{|m|, |n|\} = N$ has $8N$ elements.
:::

## 직관

$mz + n$ 꼴의 점들은 평면에 평행사변형 모양의 격자를 이룹니다. $z$가 실수축에 가까우면 이 평행사변형이 납작해져서, $m$과 $n$이 큰데도 $mz + n$이 $0$ 가까이에 올 수 있습니다. $\operatorname{Im} z \ge y_0$은 격자가 그보다 더 납작해지지 못하게 하고, $|z| \le R$은 평행사변형이 옆으로 지나치게 기울지 못하게 합니다. 두 조건을 함께 두면 $mz + n$의 크기를 $m$, $n$의 크기만으로, $z$와 상관없는 비율로 아래에서 누를 수 있습니다.

증명은 $n$이 $m$에 비해 큰지에 따라 나뉩니다. $n$이 아주 크면 $mz$가 $n$을 지우기에 모자라고, 그렇지 않으면 허수부 $m \operatorname{Im} z$만으로 충분합니다. 앞의 경우에는 $|z| \le R$이, 뒤의 경우에는 $\operatorname{Im} z \ge y_0$이 쓰입니다.

(3)은 정수의 순서쌍을 네모난 껍질로 나누어 셉니다. $N$번째 껍질은 한 변에 점이 $2N + 1$개 있는 정사각형의 테두리입니다. 껍질의 크기가 $N$에 비례하므로, $(m, n)$에 대한 합을 $N$에 대한 합으로 바꾸어 어림할 수 있습니다.

## 증명

:::idea
$|n|$이 $|mz|$보다 넉넉히 큰 경우와 그렇지 않은 경우로 나눈다. 앞의 경우에는 삼각부등식을, 뒤의 경우에는 허수부를 쓴다.
:::

:::hint
$|n| \ge 2R|m|$이면 $|mz|$는 $|n|$의 몇 분의 일 이하인가?
:::

:::hint
$mz + n$의 허수부에는 $n$이 나오는가?
:::

:::proof
**1의 증명.** $\delta = y_0/(2R)$이라 하자. [[modulus-of-complex-number]]의 (6)에 의해 $y_0 \le \operatorname{Im} z \le |z| \le R$이므로 $0 < \delta \le 1/2$이다.

$|n| \ge 2R|m|$이라 하자. $R \ge 1$이므로 $|n| \ge |m|$이고 $\max\{|m|, |n|\} = |n|$이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (4)에 의해
$$
\begin{aligned}
|mz + n| &\ge |n| - |m||z| \\
&\ge |n| - R|m| \ge \frac{|n|}{2} \ge \delta|n|
\end{aligned}
$$
이다.

$|n| < 2R|m|$이라 하자. $mz + n$의 허수부는 $m \operatorname{Im} z$이므로 $|mz + n| \ge |m|\operatorname{Im} z \ge |m|y_0$이다. $|m|y_0 = \delta \cdot 2R|m|$이고, $2R|m| > |n|$이며 $R \ge 1$이므로 $2R|m| \ge |m|$이다. 따라서 $|m|y_0 \ge \delta \max\{|m|, |n|\}$이다.

마지막 문장을 보이자. $z \in \mathfrak{H}$이면 $R = \max\{|z|, 1\}$과 $y_0 = \operatorname{Im} z$가 가정을 만족하고, $(m, n) \ne (0, 0)$이면 $\max\{|m|, |n|\} \ge 1$이다.

**3의 증명.** $N \ge 0$이라 하고 $I_N = \{k \in \mathbb{Z} : -N \le k \le N\}$이라 하자. $j$에 $j - N - 1$을 대응시키는 함수 $\{1, \dots, 2N + 1\} \to I_N$은 전단사이므로 $I_N$은 원소를 $2N + 1$개 갖는다. 정수 $k$에서 $|k| \le N$인 것은 정확히 $k \in I_N$일 때이므로, $\max\{|m|, |n|\} \le N$인 순서쌍 전체의 집합은 $Q_N = I_N \times I_N$이다. $(m, n)$을 $m$으로 보내는 함수 $Q_N \to I_N$의 섬유는 모두 원소를 $2N + 1$개 가지므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $|Q_N| = (2N + 1)^2$이다.

$N \ge 1$이면 $\max\{|m|, |n|\} = N$인 순서쌍 전체의 집합은 $Q_N - Q_{N-1}$이고 $Q_{N-1} \subseteq Q_N$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 그 원소의 개수는 $(2N + 1)^2 - (2N - 1)^2 = 8N$이다.

**2의 증명.** $\delta = y_0/(2R)$이라 하고, [[archimedean-property|아르키메데스 성질]]의 (1)로 $L/\delta \le N$인 자연수 $N$을 잡는다. 문제의 집합의 원소 $(m, n)$에는 (1)의 가정을 만족하면서 $|mz + n| \le L$인 $z$가 있으므로 $\delta \max\{|m|, |n|\} \le L$이고, $\max\{|m|, |n|\} \le N$이다. 따라서 이 집합은 (3)의 유한집합 $Q_N$의 부분집합이고, [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이다. $z \in \mathfrak{H}$를 정했을 때는 $R = \max\{|z|, 1\}$, $y_0 = \operatorname{Im} z$로 둔다.
:::

## 예시와 반례

:::example[$z = 3 + \dfrac{i}{2}$에서 작은 값]
$|z| = \sqrt{37}/2 < 3.1$이므로 $R = 3.1$, $y_0 = 1/2$로 둘 수 있습니다. $(m, n) = (1, -3)$이면 $|mz + n| = |i/2| = 1/2$이고, (1)의 오른쪽은 $\dfrac{1/2}{6.2} \cdot 3 = \dfrac{15}{62}$로 $1/2$보다 작습니다. $|mz + n|$이 $\max\{|m|, |n|\} = 3$보다 작으므로, (1)의 비율 $y_0/(2R)$을 $1$로 바꿀 수는 없습니다.
:::

:::example[$|mi + n| \le 1$인 순서쌍]
$z = i$이면 $|mi + n|^2 = m^2 + n^2$이므로 이런 순서쌍은 $(0, 0)$, $(1, 0)$, $(-1, 0)$, $(0, 1)$, $(0, -1)$의 다섯 개입니다. (1)에서 $R = y_0 = 1$로 두면 $\max\{|m|, |n|\} \le 2$만 나오고, (3)에 의해 그런 순서쌍은 $25$개입니다. (1)은 유한하다는 것을 보이기에 충분하지만 정확한 개수를 주지는 않습니다.
:::

:::counterexample[$R \ge 1$을 뺀 경우: $z = i/10$]
$R = y_0 = 1/10$으로 두면 $|z| \le R$이고 $y_0 \le \operatorname{Im} z$이며 $y_0/(2R) = 1/2$입니다. 그런데 $(m, n) = (1, 0)$에서 $|mz + n| = 1/10$은 $\dfrac{1}{2} \cdot 1$보다 작습니다. $|z|$가 $1$보다 작을 때도 $R = 1$로 두어 (1)을 쓰면 됩니다.
:::

:::counterexample[실수 $z = 1/2$]
$(m, n) = (2k, -k)$이면 모든 자연수 $k$에서 $mz + n = 0$입니다. $\operatorname{Im} z > 0$이라는 가정이 없으면 (1)의 마지막 문장도, (2)의 유한성도 성립하지 않습니다.
:::

## 확인 질문

:::check[$L < 0$이면 (2)의 집합은 무엇인가?]
공집합입니다. $|mz + n| \ge 0$이기 때문입니다. 공집합도 유한집합이므로 (2)는 이때도 성립합니다.
:::

:::check[두 번째 껍질의 순서쌍을 네 변으로 나누어 세면 왜 $4 \cdot 5 = 20$이 아니라 $16$인가?]
$\max\{|m|, |n|\} = 2$인 점들은 한 변에 점이 $5$개 있는 정사각형의 테두리입니다. 네 변의 점을 그냥 더하면 네 꼭짓점을 두 번씩 셉니다. 그래서 $20 - 4 = 16 = 8 \cdot 2$입니다.
:::
