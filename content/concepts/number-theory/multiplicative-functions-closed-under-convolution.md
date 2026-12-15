---
title: 곱셈적 함수의 디리클레 곱은 곱셈적
title_en: The Dirichlet Convolution of Multiplicative Functions Is Multiplicative
aliases: [곱셈적 함수의 디리클레 역, Dirichlet convolution of multiplicative functions, Dirichlet inverse of a multiplicative function]
kind: theorem
field: number-theory
msc: ["11A25"]
level: undergrad
proof: full
summary: 곱셈적 함수 f, g 의 디리클레 곱 f ∗ g 는 곱셈적이고, 곱셈적 함수의 디리클레 역도 곱셈적이다. 따라서 f ∗ g 가 곱셈적 함수 h 와 같음을 보이려면 소수의 거듭제곱에서의 값만 비교하면 된다.
requires: [function, prime-number, well-ordering-principle, strong-induction, greatest-common-divisor, prime-power-divisors, real-number-arithmetic, finite-sum-of-reals, sum-over-a-finite-set, arithmetic-function, divisor-pairs, dirichlet-convolution]
sources:
  - ref: oi-wiki-arithmetic-functions
    loc: 狄利克雷卷积 (dirichlet.md), Dirichlet 卷积 절의 性质 소절 끝, 곱셈적 함수에 관한 정리 dirichlet.md:105–108, 증명 dirichlet.md:110–143; 数论基础 (basic.md), 积性函数 소절의 性质 basic.md:395–412
    checked: original
    note: "출처는 '곱셈적 함수 f, g 에 대하여 f ∗ g 도 곱셈적이고, 역원 f⁻¹ 은 반드시 있으며 그것도 곱셈적이다'를 한 정리로 진술한다(dirichlet.md:107–108). 이 항목의 (1), (2)가 그것이다. basic.md 의 积性函数 性质 소절도 두 곱셈적 함수의 디리클레 곱 꼴 Σ_{d|x} f(d)g(x/d) 가 곱셈적이라고 증명 없이 적는다(basic.md:404). 출처의 증명의 첫째 부분(第一点)은 두 합의 곱을 펼쳐 f, g 의 곱셈성으로 n₁n₂ 의 약수 위의 합으로 모으고, 합의 순서를 바꾸는 근거를 'k 의 소인수를 n₁ 의 것과 n₂ 의 것으로 나눈다'고 말로 설명한다(dirichlet.md:122). 이 항목은 그 대응을 약수의 쌍과 서로소인 약수로 나누기의 (4)의 (iii)의 전단사로 쓴다. 출처의 증명의 둘째 부분(第二点)은 역원의 점화식에서 출발해 '수학적 귀납법'으로, 귀납 가정을 ℓ₁ℓ₂ < n₁n₂ 이고 서로소인 ℓ₁, ℓ₂ 에 대한 등식으로 둔다(dirichlet.md:124–143). 이 항목은 같은 계산을 강한 귀납법으로 적고, n₁n₂ > 1 로 나누는 대신 𝐞(mn) = 𝐞(m)𝐞(n) 을 써서 mn = 1 인 경우도 같은 식으로 다룬다. 출처는 곱셈적 함수가 소수의 거듭제곱에서의 값으로 정해진다는 것을 basic.md 의 积性函数 性质 소절에서 F(x) = ∏ F(p_i^{k_i}) 로 적는다(basic.md:408–410). 이 항목의 (3)의 (ii)는 그것을 산술함수와 곱셈적 함수의 (5)로 쓴 꼴이다. 출처는 dirichlet.md 의 '结果为积性函数的情形' 소절에서도 f, g 가 곱셈적이면 h = f ∗ g 는 소수의 거듭제곱에서의 값 h(p^e) = Σ_{i=0}^{e} f(p^i)g(p^{e−i}) 만 정하면 된다고 적는다(dirichlet.md:441–444). 확인 질문 '$f$, $g$가 곱셈적이고 $p$가 소수일 때 $(f \\ast g)(p^2)$를 $f$, $g$의 값으로 쓰면?'은 이 식의 e = 2 인 경우이다. 출처는 완전 곱셈적 함수의 디리클레 곱과 디리클레 역이 완전 곱셈적이라고는 할 수 없다고 적고(dirichlet.md:259), 반례 '완전 곱셈적인 𝟏 끼리의 곱'은 그 한 경우이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 디리클레 역의 존재 증명 통독, μ 부분합과 Σφ(d) = n 재계산."
added: 2026-12-15
---

:::statement
산술함수, 곱셈적 함수, 산술함수 $\mathbf{1}$과 $\mathbf{e}$는 [[arithmetic-function|산술함수와 곱셈적 함수]]의 것이고, $\operatorname{Div}(n)$, $\operatorname{Div}_2(n)$, $\sum_{d \mid n}$은 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 것이며, 디리클레 곱 $f \ast g$와 디리클레 역은 [[dirichlet-convolution|디리클레 곱]]의 것이다. 최대공약수는 [[greatest-common-divisor|최대공약수]]의 것이고 거듭제곱 $p^k$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다.

$f$, $g$, $h$가 산술함수일 때 다음이 성립한다.

1. (곱셈적 함수의 디리클레 곱) $f$와 $g$가 곱셈적이면 $f \ast g$도 곱셈적이다.
2. (곱셈적 함수의 디리클레 역) $f$가 곱셈적이면 $f(1) = 1 \ne 0$이므로 $f$의 디리클레 역이 있고, 그 디리클레 역도 곱셈적이다.
3. (소수의 거듭제곱에서 비교하기)
   - (i) $f$가 곱셈적이면 $f \ast \mathbf{1}$, 곧 $n$에서의 값이 $\sum_{d \mid n} f(d)$인 산술함수는 곱셈적이다. 소수 $p$와 $0$ 이상인 정수 $k$에서 그 값은
     $$
     \begin{aligned}
     &(f \ast \mathbf{1})(p^k) \\
     &\quad = 1 + \sum_{j=1}^{k} f(p^j)
     \end{aligned}
     $$
     이다.
   - (ii) $f$, $g$, $h$가 곱셈적이고 모든 소수 $p$와 모든 자연수 $k$에서 $(f \ast g)(p^k) = h(p^k)$이면 $f \ast g = h$이다.
:::

:::english
Arithmetic functions, multiplicative functions and the arithmetic functions $\mathbf{1}$ and $\mathbf{e}$ are as in the entry on arithmetic and multiplicative functions; $\operatorname{Div}(n)$, $\operatorname{Div}_2(n)$ and $\sum_{d \mid n}$ are as in the entry on divisor pairs; the Dirichlet convolution $f \ast g$ and the Dirichlet inverse are as in the entry on Dirichlet convolution. The greatest common divisor is as in the entry on the greatest common divisor and powers $p^k$ are as in the entry on divisors that are prime powers.

For arithmetic functions $f$, $g$, $h$, the following hold.

1. (Convolution of multiplicative functions) If $f$ and $g$ are multiplicative, then $f \ast g$ is multiplicative.
2. (Dirichlet inverse of a multiplicative function) If $f$ is multiplicative, then $f(1) = 1 \ne 0$, so $f$ has a Dirichlet inverse, and that Dirichlet inverse is also multiplicative.
3. (Comparing at prime powers)
   - (i) If $f$ is multiplicative, then $f \ast \mathbf{1}$, that is, the arithmetic function whose value at $n$ is $\sum_{d \mid n} f(d)$, is multiplicative. At a prime $p$ and an integer $k \ge 0$ its value is
     $$
     \begin{aligned}
     &(f \ast \mathbf{1})(p^k) \\
     &\quad = 1 + \sum_{j=1}^{k} f(p^j).
     \end{aligned}
     $$
   - (ii) If $f$, $g$, $h$ are multiplicative and $(f \ast g)(p^k) = h(p^k)$ for every prime $p$ and every natural number $k$, then $f \ast g = h$.
:::

## 직관

$m$과 $n$이 서로소이면 $mn$의 약수는 $m$의 약수 하나와 $n$의 약수 하나를 곱한 것으로 정확히 한 가지로 쓰입니다. 그래서 $mn$의 약수의 쌍 위의 합 $(f \ast g)(mn)$은 $m$의 약수의 쌍 위의 합과 $n$의 약수의 쌍 위의 합의 곱으로 펼쳐집니다. 펼친 각 항 $f(a_1 a_2)\,g(b_1 b_2)$를 $f(a_1)f(a_2)\,g(b_1)g(b_2)$로 쪼갤 수 있는 것은 $a_1$과 $a_2$가 서로소이고 $b_1$과 $b_2$가 서로소이기 때문이고, 여기에서 $f$와 $g$의 곱셈성이 쓰입니다.

디리클레 역 $g$는 점화식으로 작은 값부터 차례로 정해지므로, 곱셈성도 작은 곱부터 차례로 보입니다. $g(mn)$을 정하는 식에 나오는 $g(b_1 b_2)$는 모두 $b_1 b_2 < mn$이어서 이미 쪼개져 있고, 그 식은 곧 $g(mn)$과 $g(m)g(n)$이 같은 식을 만족한다는 것을 보여 줍니다.

(3)의 (ii)는 실용적인 판정입니다. 양쪽이 곱셈적이면 같은지 보려고 모든 $n$을 볼 필요 없이 소수의 거듭제곱만 보면 됩니다. $f \ast g$가 곱셈적이라는 것을 (1)이 보장하므로 이 판정을 디리클레 곱에 쓸 수 있습니다.

## 증명

:::idea
(1)은 서로소인 두 수의 약수의 쌍을 곱으로 짝짓는 전단사로 합을 옮기고, 곱셈성으로 항을 쪼갠 뒤 두 합의 곱으로 묶습니다. (2)는 곱 $mn$에 대한 강한 귀납법입니다. $(f \ast g)(mn) = \mathbf{e}(mn) = \mathbf{e}(m)\mathbf{e}(n) = (f \ast g)(m)(f \ast g)(n)$의 양변을 같은 전단사로 펼치면, $a_1 = a_2 = 1$인 한 항만 빼고 모든 항이 귀납 가정으로 같아집니다.
:::

:::proof
아래에서 유한집합 위의 합의 번호는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, (나눔)은 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]], (곱)은 [[dirichlet-convolution|디리클레 곱]], (산술)은 [[arithmetic-function|산술함수와 곱셈적 함수]]의 번호이다. $m$, $n$이 $\gcd(m, n) = 1$인 자연수일 때, (나눔)의 (4)의 (iii)의 전단사를
$$
\begin{aligned}
\pi : {}&\operatorname{Div}_2(m) \times \operatorname{Div}_2(n) \\
&\to \operatorname{Div}_2(mn), \\
\pi\bigl((a_1, b_1), {}&(a_2, b_2)\bigr) = (a_1 a_2,\, b_1 b_2)
\end{aligned}
$$
로 쓰자(증명 안에서만 쓰는 이름이다). $((a_1, b_1), (a_2, b_2))$가 그 정의역에 있으면 $a_1, b_1 \in \operatorname{Div}(m)$이고 $a_2, b_2 \in \operatorname{Div}(n)$이므로 (나눔)의 (4)의 (i)에 의해 $\gcd(a_1, a_2) = 1$이고 $\gcd(b_1, b_2) = 1$이다. 이것을 (가)라 하자.

또 산술함수 $u$, $v$에 대하여, 유한집합 위의 합의 (3)을 $\pi$에 쓰면
$$
\begin{aligned}
&(u \ast v)(mn) \\
&\quad = \sum_{((a_1, b_1), (a_2, b_2))} u(a_1 a_2)\, v(b_1 b_2)
\end{aligned}
$$
이다(오른쪽 합은 $\operatorname{Div}_2(m) \times \operatorname{Div}_2(n)$ 위의 합). 이것을 (나)라 하자. 또 유한집합 위의 합의 (8)과 (K1), (K2)에 의해
$$
\begin{aligned}
&(u \ast v)(m)\,(u \ast v)(n) \\
&\quad = \sum_{((a_1, b_1), (a_2, b_2))} u(a_1)u(a_2) \\
&\qquad \cdot v(b_1)v(b_2)
\end{aligned}
$$
이다. 이것을 (다)라 하자.

**(1)** (곱)의 (1)의 (i)에 의해 $(f \ast g)(1) = f(1)g(1) = 1 \cdot 1 = 1$이다. $\gcd(m, n) = 1$이면 (가)와 $f$, $g$의 곱셈성에 의해 (나)의 각 항은 $f(a_1)f(a_2)\,g(b_1)g(b_2)$이므로, (나)와 (다)를 $u = f$, $v = g$에 쓰면 $(f \ast g)(mn) = (f \ast g)(m)\,(f \ast g)(n)$이다. 따라서 $f \ast g$는 곱셈적이다.

**(2)** $f$가 곱셈적이면 $f(1) = 1$이고 (K4)에 의해 $1 \ne 0$이므로 (곱)의 (6)의 (ii)에 의해 $f$의 디리클레 역 $g$가 있고 $g(1) = f(1)^{-1} = 1$이다. 자연수 $N$마다 명제 $S_N$: "$\gcd(m, n) = 1$이고 $mn = N$인 모든 자연수 $m$, $n$에서 $g(mn) = g(m)\,g(n)$이다"를 [[strong-induction|강한 귀납법]]으로 보인다.

기초 단계: $mn = 1$인 자연수 $m$, $n$은 $1$의 양의 약수이므로 [[prime-number|소수]]의 진술에 의해 $1 \le m \le 1$, $1 \le n \le 1$이고 (L2)에 의해 $m = n = 1$이며, $g(1) = 1 = g(1)g(1)$이다.

귀납 단계: $N \ge 1$이고 $S_1, \dots, S_N$이 참이라 하자. $\gcd(m, n) = 1$이고 $mn = N + 1$인 자연수 $m$, $n$을 잡는다. 정의역 $\operatorname{Div}_2(m) \times \operatorname{Div}_2(n)$에서 원소 $((1, m), (1, n))$을 뺀 집합을 $O$라 하자. $((a_1, b_1), (a_2, b_2)) \in O$이면 $(a_1, a_2) \ne (1, 1)$이다($a_1 = 1$이면 $b_1 = m$이고 $a_2 = 1$이면 $b_2 = n$이다). $a_1 a_2 = 1$이면 $a_1$, $a_2$는 $1$의 양의 약수이므로 기초 단계와 같은 까닭으로 둘 다 $1$이어서, $a_1 a_2 \ne 1$이다. 따라서 $\pi$의 값 $(a_1 a_2, b_1 b_2)$는 (곱)의 (6)의 (ii)의 $R(mn)$에 들고, 같은 곳에 의해 $b_1 b_2 < mn = N + 1$, 곧 (Z1)에 의해 $b_1 b_2 \le N$이다. (가)에 의해 $\gcd(b_1, b_2) = 1$이므로 귀납 가정 $S_{b_1 b_2}$에 의해 $g(b_1 b_2) = g(b_1)\,g(b_2)$이다. 또 (가)와 $f$의 곱셈성에 의해 $f(a_1 a_2) = f(a_1)f(a_2)$이다.

이제 (산술)의 (2)와 (1)에 의해 $\mathbf{e}$는 곱셈적이므로
$$
\begin{aligned}
(f \ast g)(mn) &= \mathbf{e}(mn) = \mathbf{e}(m)\,\mathbf{e}(n) \\
&= (f \ast g)(m)\,(f \ast g)(n)
\end{aligned}
$$
이다. 왼쪽을 (나)로, 오른쪽을 (다)로 펼치고, 유한집합 위의 합의 (5)의 (ii)와 (1)의 (iii)으로 원소 $((1, m), (1, n))$의 항을 떼어 내자. 그 항은 왼쪽에서 $f(1)g(mn) = g(mn)$이고 오른쪽에서 $f(1)f(1)g(m)g(n) = g(m)g(n)$이다. $O$의 원소에서는 위에서 본 것처럼 두 쪽의 항이 같다. 따라서
$$
g(mn) + s = g(m)\,g(n) + s
$$
이고(여기서 $s$는 $O$ 위의 같은 합), 양변에서 $s$를 빼면 $g(mn) = g(m)\,g(n)$이다. 따라서 $S_{N+1}$이 참이다.

강한 귀납법에 의해 모든 $S_N$이 참이고, $g(1) = 1$이므로 $g$는 곱셈적이다.

**(3)** (i) (산술)의 (2)와 (1)에 의해 $\mathbf{1}$은 곱셈적이므로 (1)에 의해 $f \ast \mathbf{1}$은 곱셈적이고, (곱)의 (1)의 (iii)에 의해 그 $n$에서의 값은 $\sum_{d \mid n} f(d)$이다. (곱)의 (1)의 (ii)를 $g = \mathbf{1}$에 쓰면 $(f \ast \mathbf{1})(p^k) = f(1) \cdot 1 + \sum_{j=1}^{k} f(p^j) \cdot 1 = 1 + \sum_{j=1}^{k} f(p^j)$이다((K4)와 [[finite-sum-of-reals|실수의 유한 합]]의 (4)).

(ii) (1)에 의해 $f \ast g$는 곱셈적이다. $f \ast g$와 $h$는 둘 다 곱셈적이고 모든 소수의 거듭제곱 $p^k$($k \ge 1$)에서 값이 같으므로 (산술)의 (5)에 의해 $f \ast g = h$이다.
:::

## 예시와 반례

:::example[항등 산술함수와 𝟏 의 곱을 12 에서 쪼개기]
$\operatorname{id}$와 $\mathbf{1}$은 곱셈적이므로 (1)에 의해 $\operatorname{id} \ast \mathbf{1}$, 곧 $n$의 양의 약수의 합은 곱셈적입니다. $12 = 4 \cdot 3$이고 $\gcd(4, 3) = 1$이므로
$$
\begin{aligned}
(\operatorname{id} \ast \mathbf{1})(12) &= (1 + 2 + 4)(1 + 3) \\
&= 7 \cdot 4 = 28
\end{aligned}
$$
입니다. 직접 더하면 $1 + 2 + 3 + 4 + 6 + 12 = 28$로 같습니다.
:::

:::example[𝟏 의 디리클레 역을 6 에서 쪼개기]
[[dirichlet-convolution|디리클레 곱]]의 예시에서 $\mathbf{1}$의 디리클레 역 $g$는 $g(2) = g(3) = -1$, $g(6) = 1$이었습니다. (2)에 의해 $g$는 곱셈적이고, 실제로 $g(6) = 1 = (-1)(-1) = g(2)\,g(3)$입니다.
:::

:::counterexample[6 에서만 값을 바꾼 함수와 𝟏 의 곱]
$f$를 $f(6) = 0$이고 나머지 자연수에서 $1$인 산술함수라 하면 $f(6) = 0 \ne 1 = f(2)f(3)$이므로 $f$는 곱셈적이 아닙니다. 이때 $(f \ast \mathbf{1})(6) = f(1) + f(2) + f(3) + f(6) = 3$이지만 $(f \ast \mathbf{1})(2)\,(f \ast \mathbf{1})(3) = 2 \cdot 2 = 4$이므로 $f \ast \mathbf{1}$도 곱셈적이 아닙니다. (1)의 가정 "$f$가 곱셈적"을 빼면 결론이 성립하지 않는 경우가 있습니다.
:::

:::counterexample[완전 곱셈적인 𝟏 끼리의 곱]
$\mathbf{1}$은 완전 곱셈적이지만 $\mathbf{1} \ast \mathbf{1}$, 곧 양의 약수의 개수는 완전 곱셈적이 아닙니다. $(\mathbf{1} \ast \mathbf{1})(4) = 3$이지만 $(\mathbf{1} \ast \mathbf{1})(2)^2 = 2^2 = 4$입니다. (1)은 "곱셈적"을 지키지만 "완전 곱셈적"까지 지키지는 않습니다.
:::

## 확인 질문

:::check[$72$의 양의 약수의 개수를 (3)의 (i)로 구하면?]
$72 = 8 \cdot 9$이고 $\gcd(8, 9) = 1$입니다. (3)의 (i)을 $f = \mathbf{1}$에 쓰면 $(\mathbf{1} \ast \mathbf{1})(2^3) = 1 + 3 = 4$, $(\mathbf{1} \ast \mathbf{1})(3^2) = 1 + 2 = 3$이므로 개수는 $4 \cdot 3 = 12$입니다(1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72).
:::

:::check[$f$, $g$가 곱셈적이고 $p$가 소수일 때 $(f \ast g)(p^2)$를 $f$, $g$의 값으로 쓰면?]
[[dirichlet-convolution|디리클레 곱]]의 (1)의 (ii)에 의해 $f(1)g(p^2) + f(p)g(p) + f(p^2)g(1)$이고, $f(1) = g(1) = 1$이므로 $g(p^2) + f(p)g(p) + f(p^2)$입니다.
:::
