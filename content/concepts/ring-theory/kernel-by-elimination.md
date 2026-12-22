---
title: 다항식 대입의 핵
title_en: Kernels of Polynomial Substitutions
aliases: [다항식들 사이의 관계식, 대수적 관계, algebraic relations, kernel of a polynomial map, subalgebra membership]
kind: theorem
field: ring-theory
msc: ["13P10"]
level: undergrad
proof: full
summary: 부정원에 주어진 다항식을 대입하는 준동형의 핵은 주어진 다항식들 사이에 성립하는 관계식 전체이다. 새 부정원에서 주어진 다항식을 뺀 것들로 생성한 아이디얼에서 원래 부정원을 없애면 이 핵이 된다는 것과, 어떤 다항식이 주어진 다항식들의 다항식으로 쓰이는지를 표준꼴 하나로 판정하는 법을 증명한다.
requires: [subset, function, injective-surjective-bijective, function-composition, field, integral-domain, subring, ring-homomorphism, ideal, ideal-generated-by-finitely-many-elements, quotient-ring, maximal-and-prime-ideals, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, properties-of-polynomial-rings-in-several-variables, monomial-order, standard-monomial-orders, leading-exponent, normal-form-modulo-an-ideal, groebner-basis, reduced-groebner-basis, buchberger-product-criterion, elimination-order, elimination-theorem]
sources:
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.3 Application of Gröbner basis, Elimination theory, Theorem 2.26과 그 뒤의 문단 (p.37); 2.6 Exercises, Exercise 2.5 (p.49)"
    checked: original
    note: "출처의 소거 정리를 새 부정원을 더한 환에 쓰는 것이 이 항목의 방법이다. 출처는 소거 아이디얼이 남은 변수 z₁, …, z_n 사이의 관계를 말해 준다고 적는다. 이 항목의 진술의 꼴과 증명은 이 사이트가 적었다. Exercise 2.5 의 2 는 두 식의 공통 영점으로 주어진 곡선을 좌표평면에 사영한 것의 방정식을 소거로 구하게 한다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.3.2 The case of arbitrary ideals, Exercise 6.3.4 (p.504)"
    checked: original
    note: "출처의 연습문제는 x² − y 와 x³ − z 로 생성한 아이디얼의 그뢰브너 기저를 다룬다. 예시 'T 의 제곱과 세제곱 사이의 관계식'의 아이디얼과 부정원의 이름만 다르다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$과 $m \ge 0$은 정수, $F$는 [[field|체]]이고 $P = F[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이며 $f_1, \dots, f_m \in P$이다. 부정원이 $m$개인 다항식환을 $B = F[Y_1, \dots, Y_m]$으로 쓰고,
$$
\begin{aligned}
&\varphi : B \to P, \\
&\varphi(h) = h(f_1, \dots, f_m)
\end{aligned}
$$
을 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 환 준동형이라 하자. $\varphi$의 핵 $\operatorname{Ker} \varphi$는 $h(f_1, \dots, f_m) = 0$인 $h$, 곧 $f_1, \dots, f_m$ 사이의 관계식 전체이다.

부정원이 $n + m$개인 다항식환을 $Q = F[X_1, \dots, X_n, Y_1, \dots, Y_m]$으로 쓴다. 처음 $n$개의 부정원이 $X_i$이고 $n + j$번째 부정원이 $Y_j$이다. [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (1)에 따라 $X_i$를 $X_i$로 보내는 단사 환 준동형 $P \to Q$에 의한 $f \in P$의 상을 $\tilde f$로, $Y_j$를 $Y_j$로 보내는 단사 환 준동형 $B \to Q$에 의한 $h \in B$의 상을 $\tilde h$로 쓴다. $Q$의 [[ideal-generated-by-finitely-many-elements|아이디얼]]
$$
\begin{aligned}
J = {} &(Y_1 - \tilde f_1)Q + \cdots \\
&+ (Y_m - \tilde f_m)Q
\end{aligned}
$$
를 생각하자. 다음이 성립한다.

1. (대입 준동형의 핵) $X_i$를 $X_i$로, $Y_j$를 $f_j$로, 상수 다항식을 그대로 보내는 환 준동형 $\theta : Q \to P$가 정확히 하나 있고, $\theta$는 전사이며 $\operatorname{Ker} \theta = J$이다. $f \in P$이면 $\theta(\tilde f) = f$이고, $h \in B$이면 $\theta(\tilde h) = \varphi(h)$이다.
2. (관계식의 아이디얼) $h \in B$에 대하여 $h \in \operatorname{Ker} \varphi$인 것은 정확히 $\tilde h \in J$일 때이다. 곧 $\operatorname{Ker} \varphi$는 $J$에서 처음 $n$개의 부정원을 없앤 [[elimination-theorem|소거 아이디얼]]을 $B$로 옮긴 것이다. $\operatorname{Ker} \varphi$는 $B$의 [[maximal-and-prime-ideals|소 아이디얼]]이다.

(3)과 (4)에서 $\preceq$는 $\mathbb{Z}_{\ge 0}^{n+m}$ 위의, 처음 $n$개의 부정원의 [[elimination-order|소거 순서]]이고, $Q$의 [[groebner-basis|그뢰브너 기저]]와 [[normal-form-modulo-an-ideal|표준꼴]] $\operatorname{nf}_J$는 이 순서에 관한 것으로 한다.

3. (구하기) $G$가 $J$의 그뢰브너 기저이고 $\tilde h_1, \dots, \tilde h_t$가 $G$의 항 가운데 $X_1, \dots, X_n$이 나타나지 않는 것을 차례로 늘어놓은 것이면, $(h_1, \dots, h_t)$는 $\preceq$가 $B$에 물려주는 순서에 관한 $\operatorname{Ker} \varphi$의 그뢰브너 기저이다. 특히 $\operatorname{Ker} \varphi = h_1B + \cdots + h_tB$이다.
4. (상에 속하는지) $f \in P$가 $\varphi$의 상에 속하는 것, 곧 $f = h(f_1, \dots, f_m)$인 $h \in B$가 있는 것은 정확히 $\operatorname{nf}_J(\tilde f)$에 $X_1, \dots, X_n$이 나타나지 않을 때이다. 이때 $\operatorname{nf}_J(\tilde f) = \tilde h$인 $h \in B$가 하나 있고 $f = h(f_1, \dots, f_m)$이다.
:::

:::english
Let $n \ge 0$ and $m \ge 0$ be integers, $F$ a field, $P = F[X_1, \dots, X_n]$ the polynomial ring in several variables, and $f_1, \dots, f_m \in P$. Write $B = F[Y_1, \dots, Y_m]$ for the polynomial ring in $m$ indeterminates, and let
$$
\begin{aligned}
&\varphi : B \to P, \\
&\varphi(h) = h(f_1, \dots, f_m)
\end{aligned}
$$
be the ring homomorphism of part (8) of the entry on the substitution homomorphism in several variables. Its kernel $\operatorname{Ker} \varphi$ consists of all $h$ with $h(f_1, \dots, f_m) = 0$, that is, of all relations among $f_1, \dots, f_m$.

Write $Q = F[X_1, \dots, X_n, Y_1, \dots, Y_m]$ for the polynomial ring in $n + m$ indeterminates; its first $n$ indeterminates are the $X_i$ and its $(n + j)$-th indeterminate is $Y_j$. By part (1) of the entry on separating one indeterminate there are injective ring homomorphisms $P \to Q$ sending $X_i$ to $X_i$ and $B \to Q$ sending $Y_j$ to $Y_j$; we write $\tilde f$ for the image of $f \in P$ under the former and $\tilde h$ for the image of $h \in B$ under the latter. Consider the ideal
$$
\begin{aligned}
J = {} &(Y_1 - \tilde f_1)Q + \cdots \\
&+ (Y_m - \tilde f_m)Q
\end{aligned}
$$
of $Q$. The following hold.

1. (The kernel of the substitution) There is exactly one ring homomorphism $\theta : Q \to P$ sending $X_i$ to $X_i$, $Y_j$ to $f_j$ and each constant polynomial to itself; $\theta$ is surjective and $\operatorname{Ker} \theta = J$. If $f \in P$, then $\theta(\tilde f) = f$; if $h \in B$, then $\theta(\tilde h) = \varphi(h)$.
2. (The ideal of relations) For $h \in B$, one has $h \in \operatorname{Ker} \varphi$ if and only if $\tilde h \in J$. That is, $\operatorname{Ker} \varphi$ is the transport to $B$ of the elimination ideal obtained from $J$ by eliminating the first $n$ indeterminates. $\operatorname{Ker} \varphi$ is a prime ideal of $B$.

In (3) and (4), $\preceq$ is an elimination order on $\mathbb{Z}_{\ge 0}^{n+m}$ for the first $n$ indeterminates, and Gröbner bases in $Q$ and the normal form $\operatorname{nf}_J$ are taken with respect to this order.

3. (Computing it) If $G$ is a Gröbner basis of $J$ and $\tilde h_1, \dots, \tilde h_t$ lists in order the terms of the sequence $G$ in which $X_1, \dots, X_n$ do not occur, then $(h_1, \dots, h_t)$ is a Gröbner basis of $\operatorname{Ker} \varphi$ with respect to the order that $\preceq$ induces on $B$. In particular $\operatorname{Ker} \varphi = h_1B + \cdots + h_tB$.
4. (Membership in the image) An element $f \in P$ belongs to the image of $\varphi$, that is, there is $h \in B$ with $f = h(f_1, \dots, f_m)$, if and only if $X_1, \dots, X_n$ do not occur in $\operatorname{nf}_J(\tilde f)$. In that case there is exactly one $h \in B$ with $\operatorname{nf}_J(\tilde f) = \tilde h$, and $f = h(f_1, \dots, f_m)$.
:::

## 직관

$T^2$과 $T^3$ 사이에는 $(T^2)^3 = (T^3)^2$이라는 관계가 있습니다. $Y_1^3 - Y_2^2$에 $Y_1 = T^2$, $Y_2 = T^3$을 넣으면 $0$이 된다는 말입니다. 이런 관계식을 모두 찾는 것이 $\operatorname{Ker} \varphi$를 구하는 일입니다.

방법은 이름을 붙이고 원래 것을 잊는 것입니다. $f_j$에 $Y_j$라는 이름을 붙이는 식 $Y_j = f_j$를 모두 놓고, 거기에서 $X_1, \dots, X_n$을 없앱니다. 남는 식은 이름들 $Y_1, \dots, Y_m$ 사이의 식이고, 그것이 관계식입니다. 없앨 부정원이 $X$ 쪽이므로 $X$들을 앞에 놓습니다.

$Q$에서 $J$의 원소를 $0$으로 본다는 것은 $Y_j$와 $f_j$를 같은 것으로 본다는 뜻입니다. 그러면 어떤 $q \in Q$든 $Y_j$를 모두 $f_j$로 바꿀 수 있고, 바꾼 결과가 $\theta(q)$입니다. (1)은 바꾸기 전후의 차가 꼭 $J$에 든다는 것입니다.

(4)는 거꾸로 $X$의 식을 이름들의 식으로 바꾸는 일입니다. 소거 순서에서 $X$가 들어 있는 단항식은 $Y$만의 단항식보다 모두 크므로, 표준꼴은 할 수 있으면 $X$를 다 없앤 꼴로 내려갑니다. 다 없어지면 $f$는 $f_1, \dots, f_m$의 다항식이고, 끝까지 남으면 그렇게 쓸 수 없습니다.

## 증명

:::idea
$q \in Q$에서 $Y_j$를 $\tilde f_j$로 바꾼 것과 $q$의 차가 $J$에 속함을, 몫환 $Q/J$로 가는 두 준동형이 상수와 부정원에서 같다는 것으로 보인다. 나머지는 (1)을 $Y$만의 다항식과 $X$만의 다항식에 쓰고 소거 정리를 적용한다.
:::

:::hint
$q$를 $\theta(q)$를 거쳐 $Q$로 되돌린 $\widetilde{\theta(q)}$와 $q$는 $X_i$, $Y_j$에서 각각 얼마나 다른가요?
:::

:::hint
(4)에서 $f = \varphi(h)$이면 $\tilde f - \tilde h$는 어디에 속하나요? 그러면 두 다항식의 표준꼴은 같습니다.
:::

:::proof
대입 (6)과 대입 (8)은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (6)과 (8)이다. 이 증명의 환 준동형은 모두 $1$을 $1$로 보낸다.

**1의 증명.** 대입 (8)의 (i)에 의해, $q \in Q$에 $q(X_1, \dots, X_n, f_1, \dots, f_m) \in P$를 대응시키는 함수 $\theta$는 조건을 만족하는 환 준동형이고, 대입 (6)에 의해 그런 것은 하나뿐이다. $P \to Q$와 $\theta$의 합성은 상수 다항식과 $X_i$를 그대로 두므로 대입 (6)에 의해 $P$의 항등함수이다. 곧 $\theta(\tilde f) = f$이고 $\theta$는 전사이다. $B \to Q$와 $\theta$의 합성은 상수 다항식을 그대로 두고 $Y_j$를 $f_j$로 보내므로 대입 (6)에 의해 $\varphi$와 같다. 곧 $\theta(\tilde h) = \varphi(h)$이다.

$\theta(Y_j - \tilde f_j) = f_j - f_j = 0$이고 $\operatorname{Ker} \theta$는 [[ideal|아이디얼]]의 (5)에 의해 아이디얼이므로, [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)에 의해 $J \subseteq \operatorname{Ker} \theta$이다. $\theta(1) = 1 \ne 0$이므로 $1 \notin J$이고, $J$는 진아이디얼이다. 따라서 [[quotient-ring|몫환]]의 (4)에 의해 $Q/J$는 단위원을 갖는 가환환이다.

$\pi : Q \to Q/J$를 몫환의 (5)의 표준 준동형이라 하고, $q$에 $\widetilde{\theta(q)} + J$를 대응시키는 함수를 $\pi'$이라 하자. 둘 다 환 준동형이다. 상수 다항식과 $X_i$에서 $\widetilde{\theta(q)} = q$이므로 두 값은 같다. $Y_j$에서는 $\pi'(Y_j) = \tilde f_j + J$이고 $Y_j - \tilde f_j \in J$이므로 몫환의 (3)에 의해 $\pi(Y_j)$와 같다. 대입 (6)에 의해 $\pi = \pi'$이다. 곧 모든 $q \in Q$에서
$$
q - \widetilde{\theta(q)} \in J
$$
이다. $\theta(q) = 0$이면 $q \in J$이다. 따라서 $\operatorname{Ker} \theta = J$이다.

**2의 증명.** (1)에 의해 $\varphi(h) = \theta(\tilde h)$이고, 이것이 $0$인 것은 정확히 $\tilde h \in \operatorname{Ker} \theta = J$일 때이다. $h$에 $\tilde h$를 대응시키는 함수는 $Q$의 뒤의 $m$개의 부정원을 골라 넣는 것이므로, $\{h \in B : \tilde h \in J\}$는 소거 정리에서 $J$에 대하여 $I'$으로 쓴 것이다.

$\varphi(1) = 1 \ne 0$이므로 $\operatorname{Ker} \varphi$는 진아이디얼이다. $gh \in \operatorname{Ker} \varphi$이면 $\varphi(g)\varphi(h) = 0$이고, [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)에 의해 $P$는 정역이므로 $\varphi(g) = 0$이거나 $\varphi(h) = 0$이다. 따라서 소 아이디얼이다.

**3의 증명.** (2)와 [[elimination-theorem|소거 정리]]의 (2)이다. 생성한다는 것은 [[groebner-basis|그뢰브너 기저]]의 (1)이다.

**4의 증명.** $r = \operatorname{nf}_J(\tilde f)$로 두면 $\tilde f - r \in J$이므로 (1)에 의해 $f = \theta(\tilde f) = \theta(r)$이다. $r$에 $X_1, \dots, X_n$이 나타나지 않으면, $B \to Q$는 단사이고 상이 그런 다항식 전체이므로 $r = \tilde h$인 $h \in B$가 정확히 하나 있고 $f = \theta(\tilde h) = \varphi(h)$이다.

거꾸로 $f = \varphi(h)$인 $h \in B$가 있다고 하자. $\theta(\tilde f - \tilde h) = f - \varphi(h) = 0$이므로 $\tilde f - \tilde h \in J$이고, [[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]의 (4)에 의해 $r = \operatorname{nf}_J(\tilde h)$이다. $r = 0$이면 끝이다. $r \ne 0$이면 $\tilde h \ne 0$이고($\operatorname{nf}_J(0) = 0$이다), 같은 항목의 (2)에 의해 $\operatorname{lead}(r) \preceq \operatorname{lead}(\tilde h)$이다. $\tilde h$에 $X_1, \dots, X_n$이 나타나지 않으므로 $\operatorname{lead}(\tilde h)$의 처음 $n$개의 성분은 모두 $0$이다. $\preceq$가 소거 순서이므로 $\operatorname{lead}(r)$의 처음 $n$개의 성분도 모두 $0$이고, [[elimination-order|소거 순서]]의 (6)의 (ii)에 의해 $r$에는 $X_1, \dots, X_n$이 나타나지 않는다.
:::

## 예시와 반례

예에서는 $P$의 부정원을 $T$ 또는 $U, V$로, $B$의 부정원을 $Y_1$, $Y_2$로 쓰고, $Q$에는 부정원의 차례를 $T, Y_1, Y_2$ 또는 $U, V, Y_1, Y_2$로 한 사전식 순서를 줍니다. $\tilde f$와 $f$를 같은 글자로 적습니다.

:::example[T 의 제곱과 세제곱 사이의 관계식]
$F[T]$에서 $f_1 = T^2$, $f_2 = T^3$이라 합시다. $J$는 $Y_1 - T^2$과 $Y_2 - T^3$으로 생성되고, 축소 그뢰브너 기저는
$$
\begin{aligned}
&T^2 - Y_1, \quad TY_1 - Y_2, \\
&TY_2 - Y_1^2, \quad Y_1^3 - Y_2^2
\end{aligned}
$$
입니다. $T$가 없는 것은 마지막 하나이므로 $\operatorname{Ker} \varphi = (Y_1^3 - Y_2^2)B$입니다. $T^2$과 $T^3$ 사이의 관계식은 모두 $Y_1^3 - Y_2^2$의 배수입니다.

상도 살펴봅시다. $T^5$의 표준꼴은 $Y_1Y_2$입니다. 실제로 $T^5 = T^2 \cdot T^3$입니다. $T$의 표준꼴은 $T$ 자신이므로 $T$는 $T^2$과 $T^3$의 다항식이 아닙니다.
:::

:::example[두 부정원의 합과 곱]
$F = \mathbb{Q}$이고 $f_1 = U + V$, $f_2 = UV$라 합시다. $J$의 축소 그뢰브너 기저는
$$
\begin{aligned}
&U + V - Y_1, \\
&V^2 - VY_1 + Y_2
\end{aligned}
$$
입니다. 선두 지수가 [[buchberger-product-criterion|서로소]]이므로 그뢰브너 기저이고, 둘째 식은 $Y_2 - UV$에 $V(U + V - Y_1)$을 더한 것입니다. 두 식에 모두 $U$나 $V$가 나타나므로 $\operatorname{Ker} \varphi = \{0\}$입니다. 합과 곱 사이에는 관계식이 없습니다.

$U^3 + V^3$의 표준꼴은 $Y_1^3 - 3Y_1Y_2$이고, 이것은 $U^3 + V^3 = (U + V)^3 - 3(U + V)UV$를 말합니다. $(U - V)^2$의 표준꼴은 $Y_1^2 - 4Y_2$입니다.
:::

:::counterexample[합과 곱의 다항식이 아닌 $U - V$]
앞의 예에서 $U - V$의 표준꼴은 $-2V + Y_1$입니다. $V$가 남았으므로 (4)에 의해 $U - V$는 $U + V$와 $UV$의 다항식으로 쓸 수 없습니다. 제곱 $(U - V)^2$은 쓸 수 있었습니다. $U$와 $V$를 맞바꾸어 보아도 알 수 있습니다. $U + V$와 $UV$의 다항식은 그대로이지만 $U - V$는 부호가 바뀝니다.
:::

:::counterexample[$T^2$을 한 번 놓을 때와 두 번 놓을 때]
$f_1 = T^2$ 하나만 있으면 $J = (Y_1 - T^2)Q$이고 $(T^2 - Y_1)$이 그뢰브너 기저이며 $T$가 나타나므로 핵은 $\{0\}$입니다. 여기에 $f_2 = T^2$을 한 번 더 놓으면 기저는 $(T^2 - Y_2,\ Y_1 - Y_2)$가 되고 $\operatorname{Ker} \varphi = (Y_1 - Y_2)B$입니다. $\varphi$의 상은 두 경우에 같지만 핵은 다릅니다. 핵은 상만이 아니라 늘어놓은 $f_1, \dots, f_m$에 따라 정해집니다.
:::

## 확인 질문

:::check[$m = 0$이면 (2)와 (4)는 무엇을 말하는가?]
$B$는 부정원이 없는 다항식환이고 그 원소는 상수 다항식입니다. $J = \{0\}$이고 $\varphi$는 상수를 상수로 보내므로 $\operatorname{Ker} \varphi = \{0\}$입니다. $\operatorname{nf}_J(\tilde f) = \tilde f$이므로 (4)는 "$f$가 상수 다항식인 것은 정확히 $f$에 $X_1, \dots, X_n$이 나타나지 않을 때"라는 말이 됩니다.
:::

:::check[(4)에서 $f = h(f_1, \dots, f_m)$인 $h$는 하나뿐인가?]
표준꼴과 같은 $h$는 하나이지만, $f$를 나타내는 $h$는 여럿일 수 있습니다. $h$에 $\operatorname{Ker} \varphi$의 원소를 더해도 $\varphi$의 값은 같습니다. 첫 예에서 $T^6$은 $Y_1^3$으로도 $Y_2^2$으로도 나타납니다. $\operatorname{Ker} \varphi = \{0\}$이면 하나뿐입니다.
:::
