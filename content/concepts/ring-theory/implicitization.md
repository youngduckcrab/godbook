---
title: 매개식으로 주어진 집합의 방정식
title_en: Implicitization
aliases: [implicitization, 음함수화, 매개변수 소거, 다항식 매개화, polynomial parametrization]
kind: theorem
field: ring-theory
msc: ["13P10", "14Q99"]
level: undergrad
proof: full
summary: 다항식 매개식의 값으로 이루어진 집합을 품는 가장 작은 대수적 집합은, 체가 무한하면 매개식을 대입하는 준동형의 핵의 공통 영점이다. 그 방정식을 소거로 구하는 법을 다루고, 매개식의 상이 이 대수적 집합과 다를 수 있다는 것과 유한체에서는 이 정리가 성립하지 않는다는 것을 예로 보인다.
requires: [set, subset, function, image-and-preimage, finite-set, field, integral-domain, ring-homomorphism, ideal, ideal-generated-by-finitely-many-elements, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, polynomials-vanishing-everywhere-in-several-variables, monomial-order, standard-monomial-orders, leading-exponent, groebner-basis, elimination-order, elimination-theorem, kernel-by-elimination, algebraic-set, vanishing-ideal, nth-roots-of-complex-numbers]
sources:
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.1 Basic facts of algebraic geometry in affine space I, Proposition 2.11과 증명 (p.25); 2.4.3 Application of Gröbner basis, Elimination theory, Theorem 2.26 (p.37); 2.6 Exercises, Exercise 2.5 (p.49), Exercise 2.7 (p.50)"
    checked: original
    note: "Proposition 2.11 의 3은 점집합 V 에서 0 인 다항식 전체의 공통 영점이 V 를 품는 가장 작은 닫힌집합이라고 진술한다. (2)는 이것을 매개식의 상에 쓰고 그 아이디얼을 매개식을 대입하는 준동형의 핵으로 바꾼 것이다. Exercise 2.5 의 (2)는 두 식의 공통 영점인 곡선을 좌표평면에 사영한 것의 방정식을 구하게 한다. Exercise 2.7 은 거꾸로 방정식으로 주어진 집합을 기약인 조각으로 나누어 조각마다 매개식을 구하게 한다."
  - ref: stevens-early-proofs-nullstellensatz
    loc: "7 Modern algebra, 체 Ω 와 아이디얼 p 에 관한 문단들 (pp.27–28)"
    checked: original
    note: "출처는 체를 넓혀 얻은 원소 ξ₁, …, ξₙ 을 대입하면 0 이 되는 다항식 전체가 소 아이디얼을 이룬다고 적고(p.27), ξ 들이 매개변수의 대수함수일 때 매개변수에 값을 넣어 얻는 점들에서 모두 0 인 다항식 전체의 공통 영점을 V 라 하여 ξ 들이 V 를 매개식으로 정한다고 적는다(p.28 'determines the algebraic variety V in parameter form'). p.27 은 일차식으로 매개화한 직선을 예로 든다. 이 항목은 다항식 매개식만 다루고, 증명은 이 사이트가 적었다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$과 $m \ge 0$은 정수, $F$는 [[field|체]]이고 $P = F[X_1, \dots, X_n]$과 $B = F[Y_1, \dots, Y_m]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다. $f_1, \dots, f_m \in P$에 대하여
$$
\begin{aligned}
W = \{&(f_1(a), \dots, f_m(a)) : \\
&a \in F^n\} \subseteq F^m
\end{aligned}
$$
을 $f_1, \dots, f_m$으로 **매개화된 집합**(set parametrized by $f_1, \dots, f_m$)이라 한다. $\varphi : B \to P$는 $\varphi(h) = h(f_1, \dots, f_m)$인 환 준동형이고, $\operatorname{Ker} \varphi$는 [[kernel-by-elimination|다항식 대입의 핵]]의 것이다. 공통 영점 $\mathbf{Z}$와 대수적 집합은 [[algebraic-set|대수적 집합]], $\operatorname{Van}$은 [[vanishing-ideal|점집합의 소멸 아이디얼]]의 것이고, 여기서는 모두 $B$와 $F^m$에서의 것이다. 다음이 성립한다.

1. (아무 체에서나) $\operatorname{Ker} \varphi \subseteq \operatorname{Van}(W)$이고 $W \subseteq \mathbf{Z}(\operatorname{Ker} \varphi)$이다.
2. (무한체) $F$가 [[finite-set|무한집합]]이면 $\operatorname{Van}(W) = \operatorname{Ker} \varphi$이다. 따라서 $\mathbf{Z}(\operatorname{Ker} \varphi)$는 $W$를 품는 가장 작은 대수적 집합이다. 곧 $W$를 품는 대수적 집합이고, $W$를 품는 모든 대수적 집합에 포함된다. $W$가 대수적 집합인 것은 정확히 $W = \mathbf{Z}(\operatorname{Ker} \varphi)$일 때이다.
3. (방정식 구하기) $h_1, \dots, h_t$가 다항식 대입의 핵의 (3)에서 얻은 $B$의 원소이면 $\mathbf{Z}(\operatorname{Ker} \varphi) = \mathbf{Z}(h_1, \dots, h_t)$이다. $t = 0$이면 이것은 $F^m$ 전체이다.
4. (상과 다를 수 있다) $F$가 무한체이고 $n = m = 2$, $f_1 = X_1$, $f_2 = X_1X_2$이면 $\operatorname{Ker} \varphi = \{0\}$이고 $\mathbf{Z}(\operatorname{Ker} \varphi) = F^2$이지만 $(0, 1) \notin W$이다. 따라서 이 $W$는 대수적 집합이 아니다.
5. (유한체) $F$가 유한체이면 $W$는 늘 대수적 집합이다. 그러나 $n = m = 1$이고 $f_1 = \prod_{c \in F}(X_1 - c)$이면 $W = \{(0)\}$이고 $\operatorname{Ker} \varphi = \{0\}$, $\mathbf{Z}(\operatorname{Ker} \varphi) = F^1 \ne W$이다. 그러므로 모든 유한체에서, (2)의 결론이 성립하지 않는 $f_1$이 있다.
:::

:::english
Let $n \ge 0$ and $m \ge 0$ be integers, $F$ a field, and $P = F[X_1, \dots, X_n]$ and $B = F[Y_1, \dots, Y_m]$ polynomial rings in several variables. For $f_1, \dots, f_m \in P$ we call
$$
\begin{aligned}
W = \{&(f_1(a), \dots, f_m(a)) : \\
&a \in F^n\} \subseteq F^m
\end{aligned}
$$
the **set parametrized by $f_1, \dots, f_m$**. Let $\varphi : B \to P$ be the ring homomorphism $\varphi(h) = h(f_1, \dots, f_m)$, whose kernel $\operatorname{Ker} \varphi$ is that of the entry on kernels of polynomial substitutions. Common zeros $\mathbf{Z}$ and algebraic sets are those of the entry on algebraic sets, and $\operatorname{Van}$ is that of the entry on vanishing ideals, all taken in $B$ and $F^m$. The following hold.

1. (Over any field) $\operatorname{Ker} \varphi \subseteq \operatorname{Van}(W)$ and $W \subseteq \mathbf{Z}(\operatorname{Ker} \varphi)$.
2. (Infinite fields) If $F$ is infinite, then $\operatorname{Van}(W) = \operatorname{Ker} \varphi$. Hence $\mathbf{Z}(\operatorname{Ker} \varphi)$ is the smallest algebraic set containing $W$; that is, it is an algebraic set containing $W$, and it is contained in every algebraic set containing $W$. The set $W$ is algebraic if and only if $W = \mathbf{Z}(\operatorname{Ker} \varphi)$.
3. (Finding the equations) If $h_1, \dots, h_t$ are the elements of $B$ obtained in part (3) of the entry on kernels of polynomial substitutions, then $\mathbf{Z}(\operatorname{Ker} \varphi) = \mathbf{Z}(h_1, \dots, h_t)$. If $t = 0$, this is all of $F^m$.
4. (It may differ from the image) If $F$ is an infinite field, $n = m = 2$, $f_1 = X_1$ and $f_2 = X_1X_2$, then $\operatorname{Ker} \varphi = \{0\}$ and $\mathbf{Z}(\operatorname{Ker} \varphi) = F^2$, but $(0, 1) \notin W$. Hence this $W$ is not an algebraic set.
5. (Finite fields) If $F$ is a finite field, then $W$ is always an algebraic set. But if $n = m = 1$ and $f_1 = \prod_{c \in F}(X_1 - c)$, then $W = \{(0)\}$, $\operatorname{Ker} \varphi = \{0\}$ and $\mathbf{Z}(\operatorname{Ker} \varphi) = F^1 \ne W$. So over every finite field there is an $f_1$ for which the conclusion of (2) fails.
:::

## 직관

곡선을 나타내는 방법은 둘입니다. $x = t^2 - 1$, $y = t^3 - t$처럼 점을 만들어 내는 매개식이 있고, $y^2 = x^3 + x^2$처럼 점이 만족할 조건을 적는 방정식이 있습니다. 매개식은 점을 늘어놓기 쉽고, 방정식은 주어진 점이 그 위에 있는지 확인하기 쉽습니다. 이 정리는 앞의 것에서 뒤의 것을 얻는 방법입니다. 매개변수를 소거하면 됩니다.

$F$가 무한하다는 가정은 한 곳에서 쓰입니다. $h$가 $W$의 모든 점에서 $0$이라는 것은 $h(f_1, \dots, f_m)$의 값이 모든 $a \in F^n$에서 $0$이라는 것입니다. 여기에서 다항식 $h(f_1, \dots, f_m)$ 자체가 $0$이라고 하려면 "모든 점에서 값이 $0$인 다항식은 $0$뿐"이어야 합니다. 유한체에서는 그렇지 않습니다. (5)의 $f_1$이 바로 값이 모두 $0$이면서 $0$이 아닌 다항식입니다.

얻은 방정식의 해가 모두 매개식으로 나온다는 보장은 없습니다. 방정식이 말할 수 있는 것은 $W$를 품는 가장 작은 대수적 집합까지이고, $W$ 자신이 대수적 집합이 아니면 방정식으로는 $W$를 정확히 적을 수 없습니다.

## 증명

:::idea
$h \in B$를 $W$의 점 $(f_1(a), \dots, f_m(a))$에 대입한 값은 다항식 $\varphi(h)$를 $a$에 대입한 값이다. 이 등식 하나로 $\operatorname{Ker} \varphi$와 $\operatorname{Van}(W)$를 견준다.
:::

:::hint
$h \in \operatorname{Van}(W)$이면 $\varphi(h) \in P$는 $F^n$의 모든 점에서 어떤 값을 갖나요?
:::

:::proof
$h \in B$이고 $a \in F^n$이면 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (ii)에 의해
$$
\begin{aligned}
&h(f_1(a), \dots, f_m(a)) \\
&\quad = \varphi(h)(a)
\end{aligned}
$$
이다. 이것을 "값의 등식"이라 하자.

**1의 증명.** $\varphi(h) = 0$이면 값의 등식에 의해 $h$는 $W$의 모든 점에서 $0$이다. 곧 $\operatorname{Ker} \varphi \subseteq \operatorname{Van}(W)$이다. [[vanishing-ideal|점집합의 소멸 아이디얼]]의 (2)에 의해 이것은 $W \subseteq \mathbf{Z}(\operatorname{Ker} \varphi)$와 같은 말이다.

**2의 증명.** $h \in \operatorname{Van}(W)$이면 값의 등식에 의해 모든 $a \in F^n$에서 $\varphi(h)(a) = 0$이다. $F$가 무한집합이므로 [[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (3)에 의해 $\varphi(h) = 0$이고 $h \in \operatorname{Ker} \varphi$이다. (1)과 합치면 $\operatorname{Van}(W) = \operatorname{Ker} \varphi$이다. 나머지 두 문장은 점집합의 소멸 아이디얼의 (3)이다.

**3의 증명.** [[kernel-by-elimination|다항식 대입의 핵]]의 (3)에 의해 $\operatorname{Ker} \varphi = h_1B + \cdots + h_tB$이므로 [[algebraic-set|대수적 집합]]의 (2)에 의해 두 공통 영점은 같다. $t = 0$이면 $\operatorname{Ker} \varphi = \{0\}$이고 대수적 집합의 (4)에 의해 $F^m$이다.

**4의 증명.** $h \in B$, $h \ne 0$이라 하고 $h = \sum_{\beta \in \operatorname{supp} h} c_\beta Y^\beta$로 쓰자. $\varphi(h) = \sum_{\beta \in \operatorname{supp} h} c_\beta X_1^{\beta_1 + \beta_2} X_2^{\beta_2}$이고, $\beta$에 $(\beta_1 + \beta_2, \beta_2)$를 대응시키는 함수는 단사이므로 오른쪽의 단항식은 서로 다르다. 따라서 $\varphi(h) \ne 0$이다. 곧 $\operatorname{Ker} \varphi = \{0\}$이고 $\mathbf{Z}(\{0\}) = F^2$이다. $(a_1, a_1a_2) = (0, 1)$이면 $a_1 = 0$이고 $a_1a_2 = 0 \ne 1$이므로 $(0, 1) \notin W$이다. $W \ne \mathbf{Z}(\operatorname{Ker} \varphi)$이므로 (2)에 의해 $W$는 대수적 집합이 아니다.

**5의 증명.** $F$가 유한집합이면 $F^n$은 유한집합이고 $W$는 그 상이므로 유한집합이다. 대수적 집합의 (5)에 의해 $F^m$의 유한 부분집합은 대수적 집합이다.

$n = m = 1$이고 $f_1 = \prod_{c \in F}(X_1 - c)$라 하자. 모든 점에서 0 인 여러 변수 다항식의 (4)에 의해 $f_1 \ne 0$이고 모든 $a \in F^1$에서 $f_1(a) = 0$이며 $f_1$의 $X_1$에 대한 차수는 $|F| \ge 1$이다. 따라서 $W = \{(0)\}$이다. $h \in B$, $h \ne 0$이라 하고 $h = \sum_{j=0}^{d} c_j Y_1^j$, $c_d \ne 0$으로 쓰자. $P$에서 $\varphi(h) = \sum_{j=0}^{d} c_j f_1^j$이다. $c_j \ne 0$이면 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 (i)에 의해 $c_jf_1^j$의 $X_1$에 대한 차수는 $j|F|$이므로, $\varphi(h)$에서 $X_1^{d|F|}$의 계수는 $c_df_1^d$의 것과 같고 $0$이 아니다. 곧 $\varphi(h) \ne 0$이다. 그러므로 $\operatorname{Ker} \varphi = \{0\}$이고 $\mathbf{Z}(\operatorname{Ker} \varphi) = F^1$이다. $F$는 체이므로 $1 \ne 0$이고, 길이 $1$인 열 $(1)$은 $F^1$의 원소이지만 $W$에 속하지 않는다. $W$는 대수적 집합이므로 $W$를 품는 가장 작은 대수적 집합은 $W$ 자신이고, $\mathbf{Z}(\operatorname{Ker} \varphi)$는 그것과 다르다.
:::

## 예시와 반례

:::example[스스로 만나는 곡선]
$F$가 무한체이고 매개변수가 하나인 $f_1 = T^2 - 1$, $f_2 = T^3 - T$를 봅시다. $T, Y_1, Y_2$의 차례로 사전식 순서를 주면 $Y_1 - T^2 + 1$과 $Y_2 - T^3 + T$로 생성한 아이디얼의 축소 그뢰브너 기저는
$$
\begin{aligned}
&T^2 - Y_1 - 1, \quad TY_1 - Y_2, \\
&TY_2 - Y_1^2 - Y_1, \\
&Y_1^3 + Y_1^2 - Y_2^2
\end{aligned}
$$
입니다. 따라서 $\mathbf{Z}(\operatorname{Ker} \varphi)$는 방정식 $y^2 = x^3 + x^2$의 해 전체입니다.

이 경우에는 $W$와 같습니다. $(x, y)$가 해라 합시다. $x \ne 0$이면 $t = y/x$로 놓습니다. $t^2 = y^2/x^2 = x + 1$이므로 $t^2 - 1 = x$이고 $t^3 - t = t(t^2 - 1) = tx = y$입니다. $x = 0$이면 $y = 0$이고 $t = 1$에서 $(0, 0)$을 얻습니다. $t = -1$에서도 $(0, 0)$입니다. $F$의 표수가 $2$가 아니면 곡선은 $(0, 0)$을 두 번 지납니다.
:::

:::example[방정식이 하나도 없는 매개화]
$F = \mathbb{Q}$이고 $f_1 = U + V$, $f_2 = UV$이면 [[kernel-by-elimination|다항식 대입의 핵]]의 (3)으로 $\operatorname{Ker} \varphi = \{0\}$을 얻고, $W$를 품는 대수적 집합은 $\mathbb{Q}^2$ 전체뿐입니다. 그러나 $W$는 $\mathbb{Q}^2$ 전체가 아닙니다. $(0, 1)$이 $W$에 속하려면 $V = -U$이고 $-U^2 = 1$이어야 하는데 그런 유리수 $U$는 없습니다.
:::

:::counterexample[반직선을 품는 가장 작은 대수적 집합]
$F = \mathbb{R}$이고 매개변수가 하나인 $f_1 = f_2 = T^2$을 봅시다. $\operatorname{Ker} \varphi$는 $Y_1 - Y_2$로 생성되고 $\mathbf{Z}(\operatorname{Ker} \varphi)$는 직선 $y = x$입니다. $W = \{(s, s) : s \in \mathbb{R},\ s \ge 0\}$은 그 반쪽입니다. $(-1, -1)$은 방정식 $y = x$를 만족하지만 $T^2 = -1$인 실수 $T$가 없으므로 $W$에 속하지 않습니다.

$\mathbb{C}$에서는 [[nth-roots-of-complex-numbers|복소수의 n제곱근]]에 의해 모든 수에 제곱근이 있으므로 같은 매개식의 $W$가 직선 $y = x$ 전체입니다. 그렇다고 $\mathbb{C}$에서 늘 $W$가 대수적 집합인 것은 아닙니다. (4)는 $F = \mathbb{C}$에서도 성립합니다.
:::

## 확인 질문

:::check[(4)의 $W$는 어떤 집합인가?]
$x \ne 0$인 $(x, y)$는 $a = (x, y/x)$에서 얻습니다. $x = 0$이면 $a_1 = 0$이므로 $y = 0$뿐입니다. 그래서 $W$는 $x \ne 0$인 점 전체에 $(0, 0)$ 하나를 더한 집합입니다. 평면에서 직선 $x = 0$을 빼고 그 위의 한 점만 되돌려 놓은 모양입니다.
:::

:::check[$n = 0$이고 $F$가 유한체이면 (2)의 결론이 성립하는가?]
성립합니다. $n = 0$이면 $F^0$의 원소는 하나이고 $P$의 원소는 상수 다항식이므로, 그 한 점에서 값이 $0$인 다항식은 $0$뿐입니다. $W$는 한 점 $(f_1, \dots, f_m)$이고 $\operatorname{Ker} \varphi = \operatorname{Van}(W)$입니다. 유한체라고 언제나 깨지는 것은 아니며, (5)는 깨지는 매개식이 있다는 말입니다.
:::
