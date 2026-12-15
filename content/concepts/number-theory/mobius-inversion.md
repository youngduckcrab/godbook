---
title: 뫼비우스 반전
title_en: Möbius Inversion
aliases: [뫼비우스 반전 공식, Möbius inversion formula, Mobius inversion]
kind: theorem
field: number-theory
msc: ["11A25"]
level: undergrad
proof: full
summary: 산술함수 f 와 F 에 대하여 모든 n 에서 F(n) = Σ_{d|n} f(d) 인 것은 모든 n 에서 f(n) = Σ_{d|n} μ(d) F(n/d) 인 것과 같다. 더 일반적으로 g(1) ≠ 0 이면 F = f ∗ g 와 f = F ∗ (g 의 디리클레 역) 이 같고, 두 식이 성립할 때 f 가 곱셈적인 것과 F 가 곱셈적인 것이 같다.
requires: [real-number-arithmetic, sum-over-a-finite-set, arithmetic-function, divisor-pairs, dirichlet-convolution, multiplicative-functions-closed-under-convolution, mobius-function]
sources:
  - ref: oi-wiki-arithmetic-functions
    loc: 莫比乌斯反演 (mobius.md), 莫比乌斯反演 절의 정리 mobius.md:92–97, 证明一 mobius.md:99–113, 证明二 mobius.md:115–125, 拓展形式 소절의 拓展三 mobius.md:229–257; 狄利克雷卷积 (dirichlet.md), Dirichlet 卷积 절 dirichlet.md:40
    checked: original
    note: "출처는 '산술함수 f, g 에 대하여 f(n) = Σ_{d|n} g(d) ⟺ g(n) = Σ_{d|n} μ(n/d) f(d)'를 진술하고(mobius.md:92–97; 출처의 f, g 는 이 항목의 F, f 이다), 합의 순서를 바꾸는 직접 계산(证明一, mobius.md:99–113)과 디리클레 곱으로 f = 1 ∗ g ⟺ g = μ ∗ f 로 바꿔 1 ∗ μ = ε 를 쓰는 증명(证明二, mobius.md:115–125)을 둘 다 적는다. 출처의 증명 2 는 한 방향(f = 1 ∗ g ⟹ g = μ ∗ f)만 적는다. 이 항목은 증명 2 의 길로 두 방향을 모두 쓴다. 출처는 拓展形式 소절에서 '뫼비우스 반전은 μ 가 상수함수의 디리클레 역이라는 것만 썼으므로, 일반의 디리클레 역에도 같은 관계가 성립한다'고 적고(mobius.md:229), 이것을 拓展三으로 진술해 합의 순서를 바꾸는 직접 계산으로 증명한다(mobius.md:231–257; 출처는 α 의 디리클레 역이 있다고 가정할 뿐 α(1) ≠ 0 을 따로 적지 않는다). 이 항목의 (1)이 그 일반형이고 (2)가 원래의 꼴이다. 출처는 dirichlet.md:40 에서도 '뫼비우스 반전은 ε = μ ∗ 1 로 산술함수의 항등식을 바꾸는 것'이라 적는다. (3)의 곱셈성 진술은 출처의 莫比乌斯反演 절(mobius.md:88–176)에 명제로 있지 않다(그 범위에서 '积性' 0건). 다만 例题 의 풀이가 '곱셈적 함수와 상수함수 1 의 디리클레 곱은 곱셈적'이라는 이 (3)의 한 방향을 개별 함수에 쓴다(mobius.md:458, 514). 이 진술은 곱셈적 함수의 디리클레 곱과 역이 곱셈적이라는 dirichlet.md:105–108 의 정리에서 바로 나온다. 예시 'n 을 약수 위의 합으로 쓰는 함수'는 출처의 例子가 id = 1 ∗ φ 를 반전해 φ = μ ∗ id 를 얻는 것(mobius.md:131–134)과 같은 대상이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 디리클레 역의 존재 증명 통독, μ 부분합과 Σφ(d) = n 재계산."
added: 2026-12-15
---

:::statement
산술함수와 곱셈적 함수, $\mathbf{1}$, $\mathbf{e}$는 [[arithmetic-function|산술함수와 곱셈적 함수]]의 것이고, $\sum_{d \mid n}$은 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 것이며, 디리클레 곱 $\ast$와 디리클레 역은 [[dirichlet-convolution|디리클레 곱]]의 것이고, $\mu$는 [[mobius-function|뫼비우스 함수]]의 것이다.

$f$, $F$를 산술함수라 하자.

1. (일반형) $g$가 $g(1) \ne 0$인 산술함수이고 $h$가 $g$의 디리클레 역이면, $F = f \ast g$인 것은 정확히 $f = F \ast h$일 때이다.
2. (뫼비우스 반전) 다음 두 조건은 서로 같다.
   - (i) 모든 자연수 $n$에서 $F(n) = \sum_{d \mid n} f(d)$이다. 곧 $F = f \ast \mathbf{1}$이다.
   - (ii) 모든 자연수 $n$에서
     $$
     \begin{aligned}
     f(n) &= \sum_{d \mid n} \mu(d)\, F(n/d) \\
     &= \sum_{d \mid n} \mu(n/d)\, F(d)
     \end{aligned}
     $$
     이다. 곧 $f = \mu \ast F$이다.
3. (곱셈성) (2)의 두 조건이 성립하면, $f$가 곱셈적인 것은 정확히 $F$가 곱셈적일 때이다.
:::

:::english
Arithmetic and multiplicative functions, $\mathbf{1}$ and $\mathbf{e}$ are as in the entry on arithmetic and multiplicative functions; $\sum_{d \mid n}$ is as in the entry on divisor pairs; the Dirichlet convolution $\ast$ and the Dirichlet inverse are as in the entry on Dirichlet convolution; and $\mu$ is as in the entry on the Möbius function.

Let $f$, $F$ be arithmetic functions.

1. (General form) If $g$ is an arithmetic function with $g(1) \ne 0$ and $h$ is the Dirichlet inverse of $g$, then $F = f \ast g$ if and only if $f = F \ast h$.
2. (Möbius inversion) The following two conditions are equivalent.
   - (i) For every natural number $n$, $F(n) = \sum_{d \mid n} f(d)$; that is, $F = f \ast \mathbf{1}$.
   - (ii) For every natural number $n$,
     $$
     \begin{aligned}
     f(n) &= \sum_{d \mid n} \mu(d)\, F(n/d) \\
     &= \sum_{d \mid n} \mu(n/d)\, F(d);
     \end{aligned}
     $$
     that is, $f = \mu \ast F$.
3. (Multiplicativity) If the two conditions in (2) hold, then $f$ is multiplicative if and only if $F$ is multiplicative.
:::

## 직관

약수 위에서 더한 값 $F(n) = \sum_{d \mid n} f(d)$를 모두 알면 원래의 값 $f(n)$을 되찾을 수 있다는 정리입니다. $F(1) = f(1)$이고, $F(p) = f(1) + f(p)$이므로 $f(p) = F(p) - F(1)$, 이런 식으로 작은 약수부터 차례로 빼 나가면 되는데, 그 빼는 계수를 한꺼번에 적은 것이 $\mu$입니다.

디리클레 곱으로 보면 "약수 위에서 더하기"는 $\mathbf{1}$을 곱하는 것이고, $\mathbf{1}$의 디리클레 역이 $\mu$이므로 $\mu$를 곱하면 되돌아갑니다. 결합법칙이 있기 때문에 "곱하고 역을 곱하면 제자리"가 산술함수에서도 성립합니다. 같은 까닭으로 $\mathbf{1}$ 대신 $1$에서 $0$이 아닌 아무 $g$를 써도 됩니다. 이것이 (1)입니다.

## 증명

:::proof
(곱)은 [[dirichlet-convolution|디리클레 곱]]의 번호이다.

**(1)** $h$가 $g$의 디리클레 역이므로 $g \ast h = \mathbf{e}$이고 (곱)의 (2)에 의해 $h \ast g = \mathbf{e}$이다. $F = f \ast g$이면 (곱)의 (3)과 (5)에 의해
$$
\begin{aligned}
F \ast h &= (f \ast g) \ast h = f \ast (g \ast h) \\
&= f \ast \mathbf{e} = f
\end{aligned}
$$
이다. 거꾸로 $f = F \ast h$이면 같은 까닭으로 $f \ast g = (F \ast h) \ast g = F \ast (h \ast g) = F \ast \mathbf{e} = F$이다.

**(2)** (곱)의 (1)의 (iii)에 의해 (i)은 $F = f \ast \mathbf{1}$과 같다. (곱)의 정의 뒤의 두 꼴에 의해 $(\mu \ast F)(n) = \sum_{d \mid n} \mu(d)F(n/d) = \sum_{d \mid n} \mu(n/d)F(d)$이므로 (ii)는 $f = \mu \ast F$와 같고, (곱)의 (2)에 의해 이것은 $f = F \ast \mu$와 같다. $\mathbf{1}(1) = 1 \ne 0$이고 [[mobius-function|뫼비우스 함수]]의 정의에 의해 $\mu$는 $\mathbf{1}$의 디리클레 역이므로, (1)을 $g = \mathbf{1}$, $h = \mu$에 쓰면 두 조건은 같다.

**(3)** $f$가 곱셈적이면 [[arithmetic-function|산술함수와 곱셈적 함수]]의 (2)와 (1)에 의해 $\mathbf{1}$도 곱셈적이므로 [[multiplicative-functions-closed-under-convolution|곱셈적 함수의 디리클레 곱은 곱셈적]]의 (1)에 의해 $F = f \ast \mathbf{1}$은 곱셈적이다. $F$가 곱셈적이면 뫼비우스 함수의 (2)에 의해 $\mu$도 곱셈적이므로 같은 (1)에 의해 $f = \mu \ast F$는 곱셈적이다.
:::

## 예시와 반례

:::example[n 을 약수 위의 합으로 쓰는 함수]
모든 $n$에서 $F(n) = n$이 되는 $f$, 곧 $f \ast \mathbf{1} = \operatorname{id}$인 $f$는 (2)에 의해 $f(n) = \sum_{d \mid n} \mu(d)\, n/d$입니다. 처음 여섯 값은
$$
\begin{aligned}
f(1) &= 1, \quad f(2) = 2 - 1 = 1, \\
f(3) &= 3 - 1 = 2, \\
f(4) &= 4 - 2 + 0 = 2, \\
f(5) &= 5 - 1 = 4, \\
f(6) &= 6 - 3 - 2 + 1 = 2
\end{aligned}
$$
이고, 검산으로 $f(1) + f(2) + f(3) + f(6) = 1 + 1 + 2 + 2 = 6$입니다. $\operatorname{id}$가 곱셈적이므로 (3)에 의해 이 $f$도 곱셈적이고, 실제로 $f(6) = 2 = f(2)f(3)$입니다.
:::

:::counterexample[f = 𝐞 에서 μ 대신 𝟏 을 곱하면]
$f = \mathbf{e}$이면 $F = \mathbf{e} \ast \mathbf{1} = \mathbf{1}$입니다. 여기에 $\mu$ 대신 $\mathbf{1}$을 곱하면 $(\mathbf{1} \ast \mathbf{1})(2) = 2$로 $\mathbf{e}(2) = 0$과 다릅니다. 되돌리는 것은 $\mathbf{1}$의 디리클레 역인 $\mu$이고, 실제로 $\mu \ast \mathbf{1} = \mathbf{e}$입니다.
:::

## 확인 질문

:::check[모든 $n$에서 $\sum_{d \mid n} f(d) = n^2$이면 소수 $p$에서 $f(p^2)$는?]
(2)에 의해 $f(p^2) = \mu(1)F(p^2) + \mu(p)F(p) + \mu(p^2)F(1) = p^4 - p^2 + 0 = p^4 - p^2$입니다. 직접 빼 나가도 $f(1) = 1$, $f(p) = p^2 - 1$, $f(p^2) = p^4 - (p^2 - 1) - 1 = p^4 - p^2$으로 같습니다.
:::

:::check[$f$가 곱셈적이 아니면 $F = f \ast \mathbf{1}$도 곱셈적이 아닌가?]
그렇습니다. $F$가 곱셈적이면 (3)에 의해 $f$가 곱셈적이어야 하기 때문입니다. 예를 들어 $f(6) = 0$이고 나머지 자연수에서 $1$인 $f$에서는 $F(6) = 3 \ne 4 = F(2)F(3)$입니다.
:::
