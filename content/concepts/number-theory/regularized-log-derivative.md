---
title: 로그 도함수의 연장
title_en: Continuation of the Logarithmic Derivative
aliases: [제타 함수의 로그 도함수의 연장, 뉴먼의 타우버 정리에 넣을 함수, continuation of the logarithmic derivative of the zeta function]
kind: theorem
field: number-theory
msc: ["11M06", "11N05"]
level: undergrad
summary: "제타 함수의 로그 도함수의 부호를 바꾼 것에서 1/(s−1) 을 빼면, 실수부가 1 이상인 모든 점을 품는 열린집합 위의 정칙함수로 넓혀진다. 변수를 1 만큼 옮기고 1+z 로 나눈 함수도 실수부가 0 이상인 모든 점에서 정칙이고, 0 에서의 값은 −1 에서 오일러–마스케로니 상수를 뺀 수이다."
requires: [regularized-zeta-function, zeta-continuation, zeta-nonvanishing-on-the-line, zeta-near-one, harmonic-sum-and-euler-constant, logarithmic-derivative-of-zeta, von-mangoldt-function, right-half-plane, complex-power-of-a-positive-real, complex-series, complex-derivative, complex-derivative-rules, holomorphic-derivatives-and-cauchy-estimates, complex-plane-as-metric-space, open-set-in-metric-space, complex-number, complex-field]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "Theorem 8.2 와 그 증명, pp.13–14; Remark 8.4, p.14; Lemma 11.1 의 증명, p.21"
    checked: original
    note: "출처는 소수 위의 급수 Φ(s) = Σ (log p)/p^s 에서 1/(s − 1) 을 뺀 함수가 Re s ≥ 1 을 품는 열린집합에서 정칙이라고 진술하고, ζ(s) = (s − 1)^{−1}Z(s), Z(1) = 1 과 ζ′/ζ = −1/(s − 1) + Z′/Z 로 증명한다. 이 항목은 Φ 대신 폰 망골트 함수의 급수, 곧 −ζ′/ζ 자신을 쓰므로 Φ 와 −ζ′/ζ 의 차를 다루는 단계가 없다. Remark 8.4 는 영점이 고립되어 있어 Re s = 1 의 점으로 다가가는 유계인 영점의 열이 없으므로 조금 왼쪽까지 넓힐 수 있고, 반평면까지 되는지는 모른다고 적는다. (1)의 열린집합 W 가 그 열린집합의 구실을 하고, 첫 확인 질문은 이 비고와 같은 물음이다. Lemma 11.1 의 증명은 Φ(z + 1)/(z + 1) − 1/z 가 Re z ≥ 0 의 열린 근방으로 연장된다는 것을 쓰고, (3)의 G 는 그 식의 Φ 를 −ζ′/ζ 로 바꾼 것이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
함수 $\mathsf{Z} : \mathbb{H}_0 \to \mathbb{C}$는 [[regularized-zeta-function|함수 Z]], 제타 함수 $\zeta : \mathbb{H}_0 - \{1\} \to \mathbb{C}$는 [[zeta-continuation|제타 함수의 연장]], 오른쪽 반평면 $\mathbb{H}_0$은 [[right-half-plane|오른쪽 반평면]]의 것이다. 폰 망골트 함수 $\Lambda$는 [[von-mangoldt-function|폰 망골트 함수]], $n^{-s}$은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]], 복소 급수의 합은 [[complex-series|복소 급수]], 상수 $\gamma_E$는 [[harmonic-sum-and-euler-constant|조화수와 오일러–마스케로니 상수]]의 것이다. $\operatorname{Re}$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것($d$는 [[complex-plane-as-metric-space|복소평면의 거리]]), 정칙함수와 도함수는 [[complex-derivative|복소 미분]]의 것이다.

$$
W = \{s \in \mathbb{H}_0 : \mathsf{Z}(s) \ne 0\}
$$
으로 둔다. 다음이 성립한다.

1. (열린집합 $W$) $W$는 열린집합이고, $1 \le \operatorname{Re} s$인 모든 복소수 $s$는 $W$의 원소이다. $s$에서의 값이 $\mathsf{Z}'(s)/\mathsf{Z}(s)$인 함수 $W \to \mathbb{C}$는 정칙함수이다.
2. (**$1/(s - 1)$을 뺀 로그 도함수**) $s \in W$이고 $s \ne 1$이면 $\zeta(s) \ne 0$이고
   $$
   \begin{aligned}
   &-\frac{\zeta'(s)}{\zeta(s)} - \frac{1}{s - 1} \\
   &\quad = -\frac{\mathsf{Z}'(s)}{\mathsf{Z}(s)}
   \end{aligned}
   $$
   이다. 특히 $1 \le \operatorname{Re} s$이고 $s \ne 1$인 모든 $s$에서 성립한다.
3. (**변수를 옮긴 함수**) $U = \{z \in \mathbb{C} : 1 + z \in W\}$로 둔다. $U$는 $\operatorname{Re} z \ge 0$인 모든 복소수 $z$를 원소로 갖는 열린집합이고, $U$의 모든 $z$에서 $1 + z \ne 0$이다. $z \in U$에서의 값이
   $$
   G(z) = -\frac{1}{1 + z}\Bigl(1 + \frac{\mathsf{Z}'(1 + z)}{\mathsf{Z}(1 + z)}\Bigr)
   $$
   인 함수 $G : U \to \mathbb{C}$는 정칙함수이다.
4. (급수로 쓴 $G$) $\operatorname{Re} z > 0$이면
   $$
   \begin{aligned}
   G(z) &= \frac{1}{1 + z}\Bigl(-\frac{\zeta'(1 + z)}{\zeta(1 + z)}\Bigr) - \frac{1}{z} \\
   &= \frac{1}{1 + z}\sum_{n=1}^{\infty} \Lambda(n)\,n^{-(1 + z)} \\
   &\quad - \frac{1}{z}
   \end{aligned}
   $$
   이다.
5. (**$0$에서의 값**) $G(0) = -1 - \gamma_E$이다.
:::

:::english
The function $\mathsf{Z} : \mathbb{H}_0 \to \mathbb{C}$, the zeta function $\zeta : \mathbb{H}_0 - \{1\} \to \mathbb{C}$ and the right half-plane $\mathbb{H}_0$ are those of the entry on the function $\mathsf{Z}$, the entry on the continuation of the zeta function and the entry on right half-planes. The von Mangoldt function $\Lambda$, the power $n^{-s}$, sums of complex series and the constant $\gamma_E$ are those of their own entries. $\operatorname{Re}$ and the convention of writing a real number in place of a complex number are those of the entries on complex numbers and the field of complex numbers; open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$, where $d$ is the metric of the complex plane; and holomorphic functions and derivatives are those of the entry on complex differentiation.

Put
$$
W = \{s \in \mathbb{H}_0 : \mathsf{Z}(s) \ne 0\}.
$$
The following hold.

1. (The open set $W$) $W$ is an open set, and every complex number $s$ with $1 \le \operatorname{Re} s$ is an element of $W$. The function $W \to \mathbb{C}$ whose value at $s$ is $\mathsf{Z}'(s)/\mathsf{Z}(s)$ is holomorphic.
2. (**The logarithmic derivative minus $1/(s - 1)$**) If $s \in W$ and $s \ne 1$, then $\zeta(s) \ne 0$ and
   $$
   \begin{aligned}
   &-\frac{\zeta'(s)}{\zeta(s)} - \frac{1}{s - 1} \\
   &\quad = -\frac{\mathsf{Z}'(s)}{\mathsf{Z}(s)}.
   \end{aligned}
   $$
   In particular this holds for every $s$ with $1 \le \operatorname{Re} s$ and $s \ne 1$.
3. (**The shifted function**) Put $U = \{z \in \mathbb{C} : 1 + z \in W\}$. Then $U$ is an open set having every complex number $z$ with $\operatorname{Re} z \ge 0$ as an element, and $1 + z \ne 0$ for every $z$ in $U$. The function $G : U \to \mathbb{C}$ whose value at $z \in U$ is
   $$
   G(z) = -\frac{1}{1 + z}\Bigl(1 + \frac{\mathsf{Z}'(1 + z)}{\mathsf{Z}(1 + z)}\Bigr)
   $$
   is holomorphic.
4. ($G$ in terms of a series) If $\operatorname{Re} z > 0$, then
   $$
   \begin{aligned}
   G(z) &= \frac{1}{1 + z}\Bigl(-\frac{\zeta'(1 + z)}{\zeta(1 + z)}\Bigr) - \frac{1}{z} \\
   &= \frac{1}{1 + z}\sum_{n=1}^{\infty} \Lambda(n)\,n^{-(1 + z)} \\
   &\quad - \frac{1}{z}.
   \end{aligned}
   $$
5. (**The value at $0$**) $G(0) = -1 - \gamma_E$.
:::

## 직관

$-\zeta'(s)/\zeta(s)$는 $\Lambda(n)\,n^{-s}$의 합이라 소수의 정보를 담고 있지만, $s = 1$에 극이 있고 $\zeta$의 영점에서도 정해지지 않습니다. 극은 $1/(s - 1)$을 빼면 사라지고, $1 \le \operatorname{Re} s$에는 영점이 없습니다. 그래서 남는 $-\mathsf{Z}'(s)/\mathsf{Z}(s)$는 직선 $\operatorname{Re} s = 1$ 위의 모든 점과 그 왼쪽으로 조금 넘어간 곳까지 막힘없이 정칙입니다. 길에 난 구멍 하나를 메우고, 다른 구멍이 직선 위에 없음을 확인한 셈입니다. 다만 직선의 왼쪽에 구멍이 어디쯤 있는지는 말하지 않습니다. $W$는 구멍을 모두 뺀 집합일 뿐입니다.

$G$는 $z = s - 1$로 변수를 옮겨 직선을 $\operatorname{Re} z = 0$에 맞추고 $1 + z$, 곧 $s$로 나눈 것입니다. $1/(1 + z)$은 $-1$에서만 문제가 되는데 $-1$은 $U$에 없습니다. 식 (4)의 두 부분은 $z = 0$에서 각각 뜻이 없지만 $G(0)$은 정해지고, 그 값은 $\mathsf{Z}$의 $1$에서의 미분계수 $\gamma_E$로 적힙니다.

## 증명

"Z (n)"은 [[regularized-zeta-function|함수 Z]]의, "연장 (n)"은 [[zeta-continuation|제타 함수의 연장]]의, "법칙 (n)"은 [[complex-derivative-rules|복소 미분의 법칙]]의 번호입니다.

:::idea
$\mathsf{Z}$가 $0$이 아닌 곳에서 $\mathsf{Z}'/\mathsf{Z}$는 정칙이고, 비소멸 정리에 의해 그곳이 $1 \le \operatorname{Re} s$를 모두 품는다. 나머지는 연장 (7)의 등식에 $s = 1 + z$를 넣는 계산이다.
:::

:::hint
$\dfrac{1}{1 + z} \cdot \dfrac{1}{z} - \dfrac{1}{z}$을 하나의 분수로 적어 보라.
:::

:::proof
**1의 증명.** Z (1)에 의해 $\mathsf{Z}$는 정칙함수이고, [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 $\mathsf{Z}'$도 정칙함수이다. 법칙 (3)의 (iv)에 의해 $W$는 열린집합이고 $\mathsf{Z}'/\mathsf{Z}$는 $W$에서 정칙이다. $1 \le \operatorname{Re} s$이면 $s \in \mathbb{H}_0$이고 [[zeta-nonvanishing-on-the-line|직선 Re s = 1 위에서 제타 함수는 0이 아니다]]의 (2)에 의해 $\mathsf{Z}(s) \ne 0$이므로 $s \in W$이다.

**2의 증명.** $s \in W$이고 $s \ne 1$이면 $s \in \mathbb{H}_0 - \{1\}$이고 $\mathsf{Z}(s) \ne 0$이다. 연장 (4)에 의해 $\zeta(s) \ne 0$이고, 연장 (7)의 등식에서 $1/(s - 1)$을 옮기면 구하는 등식이다. 마지막 문장은 (1)에서 나온다.

**3의 증명.** $z \in U$이면 $1 + z \in W \subseteq \mathbb{H}_0$이므로 $\operatorname{Re}(1 + z) > 0$이고 $1 + z \ne 0$이다. $z_0 \in U$이면 $W$가 열린집합이므로 $B(1 + z_0, r) \subseteq W$인 실수 $r > 0$이 있다. $|z - z_0| < r$이면 $|(1 + z) - (1 + z_0)| < r$이므로 $1 + z \in W$, 곧 $z \in U$이다. 따라서 $U$는 열린집합이다. $\operatorname{Re} z \ge 0$이면 $1 \le \operatorname{Re}(1 + z)$이므로 (1)에 의해 $z \in U$이다.

$z$에서의 값이 $1 + z$인 함수 $U \to \mathbb{C}$는 정칙함수이고([[complex-derivative|복소 미분]]의 (5)) 값이 모두 $W$에 속한다. (1)과 법칙 (5)에 의해 $z$에서의 값이 $\mathsf{Z}'(1 + z)/\mathsf{Z}(1 + z)$인 함수 $U \to \mathbb{C}$는 정칙함수이다. 상수함수 $1$을 더하고 $-1$을 곱한 것을 $0$이 되지 않는 정칙함수 $1 + z$로 나눈 것이 $G$이므로, 법칙 (1)과 (3)의 (iii)에 의해 $G$는 정칙함수이다.

**4의 증명.** $\operatorname{Re} z > 0$이면 $z \ne 0$이고 $1 < \operatorname{Re}(1 + z)$이다. $q = \mathsf{Z}'(1 + z)/\mathsf{Z}(1 + z)$로 두면 (2)를 $s = 1 + z$로 써서
$$
-\frac{\zeta'(1 + z)}{\zeta(1 + z)} = \frac{1}{z} - q
$$
이다. 따라서
$$
\begin{aligned}
&\frac{1}{1 + z}\Bigl(\frac{1}{z} - q\Bigr) - \frac{1}{z} \\
&\quad = \frac{1 - (1 + z)}{z(1 + z)} - \frac{q}{1 + z} \\
&\quad = -\frac{1 + q}{1 + z} = G(z)
\end{aligned}
$$
이다. 둘째 등식은 [[logarithmic-derivative-of-zeta|제타 함수의 로그 도함수]]의 (2)에서 나온다. 연장 (1)과 [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $1 < \operatorname{Re} s$에서 그 항목의 $\zeta$, $\zeta'$은 여기의 것과 같다.

**5의 증명.** Z (2)에 의해 $\mathsf{Z}(1) = 1$이고 [[zeta-near-one|1 근처의 제타 함수]]의 (1)에 의해 $\mathsf{Z}'(1) = \gamma_E$이다. $z = 0$을 $G$의 식에 넣으면 $G(0) = -(1 + \gamma_E)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$G$의 값 몇 개]
계산하면 다음과 같습니다.

- $G(0) = -1.5772\ldots$
- $G(1) = -0.7150\ldots$
- $G(i) = -0.6777\ldots + 0.8518\ldots i$

$z = 1$에서는 (4)로 확인할 수 있습니다. $\sum \Lambda(n)\,n^{-2} = 0.5699\ldots$이므로 $\tfrac{1}{2} \cdot 0.5699\ldots - 1 = -0.7150\ldots$입니다. $z = i$는 $\operatorname{Re} z = 0$인 점이라 (4)의 급수를 쓸 수 없고, $\mathsf{Z}$로 정한 식을 씁니다.
:::

:::counterexample[$1/z$을 빼지 않으면]
$\operatorname{Re} z > 0$에서 $F(z) = \tfrac{1}{1 + z}\bigl(-\tfrac{\zeta'(1 + z)}{\zeta(1 + z)}\bigr)$로 두면 $F(z) = G(z) + \tfrac{1}{z}$입니다. $G$는 $0$에서 연속이므로 $0$ 근처에서 유계인데 $1/z$은 유계가 아닙니다. 따라서 $F$는 $0$을 품는 열린집합 위의 정칙함수로 넓힐 수 없습니다.
:::

:::counterexample[중복도가 $1$인 영점을 하나 가진 함수에서는]
$h(s) = s - 1 - i$는 직선 $\operatorname{Re} s = 1$ 위의 점 $1 + i$에서 $0$이고 $h'(s)/h(s) = \tfrac{1}{s - 1 - i}$입니다. $\mathsf{Z}$ 대신 $h$를 쓰면 $G$에 해당하는 함수는 $z = i$에서 정해지지 않고, $i$ 근처에서 유계도 아니어서 채울 수도 없습니다. $\operatorname{Re} z \ge 0$ 전체에서 정칙이려면 직선 위에 영점이 없어야 합니다.
:::

## 확인 질문

:::check[$U$가 $\operatorname{Re} z \ge 0$을 모두 품는 열린집합이면 $-\delta < \operatorname{Re} z$인 $z$를 모두 품는 $\delta > 0$이 있는가?]
이 정리에서는 나오지 않습니다. $U$의 점마다 $U$에 드는 원판이 있을 뿐이고, 허수부가 커질 때 그 반지름이 얼마나 작아지는지는 (3)이 말하지 않습니다.
:::

:::check[$G(0)$이 음수라는 것은 (4)의 두 부분에서 어떻게 보이는가?]
$z$가 작은 양수일 때 $-\zeta'(1 + z)/\zeta(1 + z)$는 $\tfrac{1}{z} - \gamma_E$에 가깝습니다. 이것을 $1 + z$로 나누면 $\tfrac{1}{z} - 1 - \gamma_E$에 가까워지므로, $\tfrac{1}{z}$을 빼고 남는 것은 $-1 - \gamma_E$쯤입니다. $-1$은 $1 + z$로 나눈 데에서, $-\gamma_E$는 $\zeta$에서 옵니다.
:::
