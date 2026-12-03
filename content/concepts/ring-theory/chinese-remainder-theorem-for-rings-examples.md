---
title: 환의 중국인의 나머지 정리의 예
title_en: Examples of the Chinese Remainder Theorem for Rings
aliases: [ℤ_mn 과 ℤ_m × ℤ_n, 두 점에서의 값과 다항식, 라그랑주 보간, Z_mn isomorphic to Z_m x Z_n, Lagrange interpolation at two points]
kind: proposition
field: ring-theory
msc: ["13"]
level: undergrad
summary: 자연수 m, n에 대하여 환 ℤ_mn과 ℤ_m × ℤ_n이 동형인 것은 정확히 gcd(m, n) = 1일 때이고, 그때 [k]를 ([k], [k])로 보내는 함수가 환 동형사상이다. 이 동형사상으로 가역원을 세어 φ(mn) = φ(m)φ(n)을 다시 얻는다. 체 F의 서로 다른 두 원소 c, d에서 f를 (f(c), f(d))로 보내는 환 준동형은 전사이고 핵이 (X − c)(X − d)F[X]이며, 두 값을 갖는 다항식을 식으로 쓸 수 있다.
requires: [set, function, number-of-elements-is-unique, greatest-common-divisor, rational-numbers-field, integers-modulo-n, left-coset, external-direct-product, direct-product-of-cyclic-groups, euler-phi-function, group-of-units-modulo-n, ring, ring-examples, ring-homomorphism, field, ideal, quotient-ring, first-isomorphism-theorem-for-rings, polynomial-ring, evaluation-homomorphism, factor-theorem-for-polynomials, product-of-ideals, comaximal-ideals, direct-product-of-rings, chinese-remainder-theorem-for-rings]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: 3.3절 Example 3.28 p.39. 6.5절 연습문제 7 p.79. 9.2절 Example 9.15 p.118, Theorem 9.21 p.119. 16.5절 Lemma 16.41 p.200, Example 16.42 p.201, Example 16.44 p.202, Example 16.45 p.202–203. 16.7절 연습문제 13–15 p.205, 연습문제 39 p.207. 부록 B 의 힌트 6.5.7 p.323, 힌트 16.7.13 p.329
    checked: original
    note: "(1)의 '서로소이면 연립 합동식의 해가 있고 법 mn 으로 하나뿐이다'는 출처 Lemma 16.41(p.200)과 같은 내용이고, 이 항목은 그것을 환 동형사상 θ 로 진술한다. 출처의 Example 16.42(p.201, x ≡ 3 (mod 4), x ≡ 4 (mod 5) 의 해 19), Example 16.44(p.202, 네 법 4, 5, 9, 7 의 해), 연습문제 13(p.205, 연립 합동식 넷)과 힌트 16.7.13(p.329)은 정수의 연립 합동식을 푸는 계산이고, 예시 'ℤ_35에서 ℤ_5 × ℤ_7로 가는 동형사상의 역함수'는 같은 종류의 계산(서로 다른 법 5 와 7)이다. Example 16.45(p.202–203)와 연습문제 14, 15(p.205)는 큰 수의 덧셈과 곱셈을 서로소인 여러 법으로 나누어 하는 계산으로, 성분마다 계산하는 θ 의 덧셈과 곱셈을 쓰는 것과 같은 발상이다. (3)은 출처 연습문제 39(p.207, 환의 중국인의 나머지 정리)를 체 위의 다항식환의 두 아이디얼 (X − c)F[X], (X − d)F[X] 에 쓴 것이다. (1)의 '동형인 것은 정확히 gcd(m, n) = 1 일 때'는 출처 9.2절 Theorem 9.21(p.119)이 군 ℤ_m × ℤ_n 과 ℤ_{mn} 에 대하여 진술하는 것과 같은 조건이고, 이 항목은 그것을 환으로 진술한다. 반례 'ℤ_4와 ℤ_2 × ℤ_2는 환으로서 동형이 아니다'는 출처 9.2절 Example 9.15(p.118)가 ℤ₂ × ℤ₂ 의 항등원이 아닌 모든 원소의 위수가 2 라는 것((a, b) + (a, b) = (0, 0))으로 ℤ₄ 와 동형이 아님을 보이는 것과 같은 대상, 같은 발상이다(3.3절 Example 3.28(p.39)도 같은 두 군을 부분군으로 구별한다). 확인 질문 'φ(15)는 얼마인가?'의 φ(15) 는 출처 6.5절 연습문제 7(p.79, n = 15, a = 4 에 대한 오일러 정리)과 힌트 6.5.7(p.323)이 쓰는 수이다."
  - ref: stacks-project-algebra
    loc: "Miscellany 절(태그 00DR), Lemma 00DT, algebra.tex:2615–2665"
    checked: original
    note: "Stacks 의 Lemma 00DT(Chinese remainder, algebra.tex:2615–2665)는 쌍마다 합이 R 인 아이디얼 I_1, …, I_r 에 대하여 R/(I_1⋯I_r) ≅ R/I_1 × ⋯ × R/I_r 이라고 한다. 이 항목의 (1)과 (3)은 그 r = 2 인 경우를 R = ℤ 와 R = F[X] 에 쓴 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 ℤ_mn 의 판정과 φ(15), 합동 계산을 다시 했다."
added: 2026-12-03
---

:::statement
환 $\mathbb{Z}$와 $\mathbb{Z}_m$은 [[ring-examples|환의 예]]의 것이고, 이 항목에서는 정수 $k$의 법 $m$, $n$, $mn$의 동치류([[integers-modulo-n|법 n의 정수]])를 각각 $[k]_m$, $[k]_n$, $[k]_{mn}$으로 쓴다. 환의 직곱 $R_1 \times R_2$는 [[direct-product-of-rings|환의 직곱]]의 것이고, 환 준동형, 환 동형사상, 핵, $\cong$은 [[ring-homomorphism|환 준동형]]의 것이다. 가역원 전체의 군 $R^{\times}$는 [[field|체]]의 것이고, $U(n)$은 [[group-of-units-modulo-n|법 n의 단원군]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이다. 다항식환 $F[X]$, 상수 다항식과 읽는 약속은 [[polynomial-ring|다항식환]]의 것이고, 대입한 값 $f(c)$는 [[evaluation-homomorphism|대입 준동형]]의 것이다.

1. (정수의 몫환) $m$과 $n$이 자연수라 하자. 환 $\mathbb{Z}_{mn}$과 $\mathbb{Z}_m \times \mathbb{Z}_n$이 환으로서 동형인 것은 정확히 $\gcd(m, n) = 1$일 때이다. $\gcd(m, n) = 1$이면 함수 $\theta : \mathbb{Z}_{mn} \to \mathbb{Z}_m \times \mathbb{Z}_n$으로서 모든 정수 $k$에서
   $$
   \theta([k]_{mn}) = ([k]_m, [k]_n)
   $$
   인 것이 정확히 하나 있고, $\theta$는 환 동형사상이다. 이 $\theta$는 [[direct-product-of-cyclic-groups|순환군의 직곱]]의 (4)의 덧셈군의 동형사상과 같은 함수이다.
2. (가역원의 개수) $m \ge 2$, $n \ge 2$이고 $\gcd(m, n) = 1$이면, (1)의 $\theta$를 $\mathbb{Z}_{mn}^{\times}$로 제한한 것은 $\mathbb{Z}_{mn}^{\times}$에서 $\mathbb{Z}_m^{\times} \times \mathbb{Z}_n^{\times}$로의 전단사이다. 따라서 $|U(mn)| = |U(m)| \cdot |U(n)|$이고 $\varphi(mn) = \varphi(m)\varphi(n)$이다.
3. (체 위의 다항식, 두 점에서의 값) $F$가 [[field|체]]이고 $c, d \in F$, $c \ne d$라 하자. 각 $f \in F[X]$에서의 값이 $(f(c), f(d))$인 함수 $\gamma : F[X] \to F \times F$는 전사인 환 준동형이고, $\gamma(1) = (1, 1)$이며
   $$
   \operatorname{Ker} \gamma = (X - c)(X - d)F[X]
   $$
   이다. 따라서 $F[X]/(X - c)(X - d)F[X] \cong F \times F$이다. 더 자세히, $u, v \in F$이면
   $$
   \begin{aligned}
   g &= (d - c)^{-1}v(X - c) \\
   &\quad - (d - c)^{-1}u(X - d)
   \end{aligned}
   $$
   은 $g(c) = u$, $g(d) = v$를 만족하고, $f \in F[X]$가 $f(c) = u$, $f(d) = v$를 만족하는 것은 정확히 $f - g \in (X - c)(X - d)F[X]$일 때이다.
:::

:::english
The rings $\mathbb{Z}$ and $\mathbb{Z}_m$ are those of the entry on examples of rings, and in this entry the classes of an integer $k$ modulo $m$, $n$, $mn$ (in the sense of the entry on integers modulo $n$) are written $[k]_m$, $[k]_n$, $[k]_{mn}$ respectively. The direct product $R_1 \times R_2$ of rings is that of the entry on direct products of rings, and ring homomorphisms, ring isomorphisms, kernels and $\cong$ are those of the entry on ring homomorphisms. The group of units $R^{\times}$ is that of the entry on fields, $U(n)$ is the group of units modulo $n$, $\varphi$ is Euler's phi function and $\gcd$ is that of the entry on the greatest common divisor. The polynomial ring $F[X]$, constant polynomials and the reading convention are those of the entry on polynomial rings, and the value $f(c)$ is that of the entry on the evaluation homomorphism.

1. (Quotient rings of the integers) Let $m$ and $n$ be natural numbers. The rings $\mathbb{Z}_{mn}$ and $\mathbb{Z}_m \times \mathbb{Z}_n$ are isomorphic as rings exactly when $\gcd(m, n) = 1$. If $\gcd(m, n) = 1$, there is exactly one function $\theta : \mathbb{Z}_{mn} \to \mathbb{Z}_m \times \mathbb{Z}_n$ with
   $$
   \theta([k]_{mn}) = ([k]_m, [k]_n)
   $$
   for every integer $k$, and $\theta$ is a ring isomorphism. This $\theta$ is the same function as the isomorphism of additive groups in item (4) of the entry on direct products of cyclic groups.
2. (Counting units) If $m \ge 2$, $n \ge 2$ and $\gcd(m, n) = 1$, then the restriction of $\theta$ from (1) to $\mathbb{Z}_{mn}^{\times}$ is a bijection from $\mathbb{Z}_{mn}^{\times}$ onto $\mathbb{Z}_m^{\times} \times \mathbb{Z}_n^{\times}$. Hence $|U(mn)| = |U(m)| \cdot |U(n)|$ and $\varphi(mn) = \varphi(m)\varphi(n)$.
3. (Polynomials over a field, values at two points) Let $F$ be a field and $c, d \in F$ with $c \ne d$. The function $\gamma : F[X] \to F \times F$ whose value at each $f \in F[X]$ is $(f(c), f(d))$ is a surjective ring homomorphism, $\gamma(1) = (1, 1)$, and
   $$
   \operatorname{Ker} \gamma = (X - c)(X - d)F[X].
   $$
   Hence $F[X]/(X - c)(X - d)F[X] \cong F \times F$. More precisely, if $u, v \in F$, then
   $$
   \begin{aligned}
   g &= (d - c)^{-1}v(X - c) \\
   &\quad - (d - c)^{-1}u(X - d)
   \end{aligned}
   $$
   satisfies $g(c) = u$ and $g(d) = v$, and $f \in F[X]$ satisfies $f(c) = u$ and $f(d) = v$ exactly when $f - g \in (X - c)(X - d)F[X]$.
:::

## 직관

(1)은 정수론 입문 강의의 [[chinese-remainder-theorem|중국인의 나머지 정리]]를 환의 언어로 다시 읽은 것입니다. 법 $mn$의 동치류 하나는 법 $m$의 동치류와 법 $n$의 동치류의 짝 하나와 정확히 맞고, 이 대응은 더하기와 곱하기를 지킵니다. "연립 합동식의 해가 있다"가 $\theta$의 전사이고, "해는 법 $mn$으로 하나뿐이다"가 $\theta$의 단사입니다.

그래서 $\mathbb{Z}_{mn}$에서 하는 계산은 $\mathbb{Z}_m$과 $\mathbb{Z}_n$에서 따로 해도 됩니다. 가역원을 세는 것도 그렇습니다. 짝 $([a]_m, [a]_n)$이 가역원인 것은 두 성분이 각각 가역원일 때이므로, 가역원의 개수가 곱으로 나뉩니다((2)).

(3)은 같은 일을 다항식에서 합니다. 다항식을 $c$와 $d$에서의 값의 짝으로 보면, 어떤 두 값이든 $0$이거나 차수가 $1$ 이하인 다항식 $g$로 맞출 수 있고, 두 값이 같은 다항식은 $(X - c)(X - d)$의 배수만큼만 다릅니다. $g$의 식은 [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (1)의 $x = rb + sa$를 그대로 쓴 것입니다.

## 증명

:::idea
(1)의 한 방향은 환의 중국인의 나머지 정리의 (3)을 $m\mathbb{Z}$, $n\mathbb{Z}$에 쓰고 몫환 $\mathbb{Z}/k\mathbb{Z}$를 $\mathbb{Z}_k$로 읽는 것이고, 다른 방향은 환 동형사상이 덧셈군의 동형사상이라는 것과 순환군의 직곱의 판정이다. (2)는 단위원을 단위원으로 보내는 환 동형사상이 가역원을 가역원으로 보낸다는 것이다. (3)은 두 대입 준동형을 짝짓고 핵을 인수 정리로 구한다.
:::

:::proof
(1) $\gcd(m, n) = 1$이라 하자. [[comaximal-ideals|서로소인 아이디얼]]의 (5)에 의해 $m\mathbb{Z}$와 $n\mathbb{Z}$는 서로소이고 $m\mathbb{Z} \cap n\mathbb{Z} = mn\mathbb{Z}$이다. [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (3)에 의해, 모든 정수 $k$에서 $\eta(k + mn\mathbb{Z}) = (k + m\mathbb{Z}, k + n\mathbb{Z})$인 환 동형사상 $\eta : \mathbb{Z}/mn\mathbb{Z} \to \mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}$가 정확히 하나 있다. $mn$은 자연수이므로 [[quotient-ring|몫환]]의 (6)에 의해 몫환 $\mathbb{Z}/mn\mathbb{Z}$는 환 $\mathbb{Z}_{mn}$과 같은 환이고, $\mathbb{Z}/m\mathbb{Z}$, $\mathbb{Z}/n\mathbb{Z}$도 각각 $\mathbb{Z}_m$, $\mathbb{Z}_n$과 같은 환이다. [[left-coset|잉여류]]의 (8)에 의해 $k + mn\mathbb{Z} = [k]_{mn}$, $k + m\mathbb{Z} = [k]_m$, $k + n\mathbb{Z} = [k]_n$이다. 따라서 $\eta$는 모든 $k$에서 $\eta([k]_{mn}) = ([k]_m, [k]_n)$인 환 동형사상 $\mathbb{Z}_{mn} \to \mathbb{Z}_m \times \mathbb{Z}_n$이다. 그런 함수는 $\mathbb{Z}_{mn}$의 모든 원소가 어떤 $[k]_{mn}$이므로 하나뿐이고, 이것이 $\theta$이다. 같은 이유로 $\theta$는 순환군의 직곱의 (4)의 함수와 같다.

거꾸로 환 동형사상 $\mathbb{Z}_{mn} \to \mathbb{Z}_m \times \mathbb{Z}_n$이 있다고 하자. [[ring-homomorphism|환 준동형]]의 (1)에 의해 이것은 덧셈군 $(\mathbb{Z}_{mn}, +)$에서 덧셈군 $\mathbb{Z}_m \times \mathbb{Z}_n$으로의 전단사인 군 준동형이고, [[direct-product-of-rings|환의 직곱]]의 정의에 의해 이 덧셈군은 두 덧셈군의 직곱이다. 따라서 군으로서 $\mathbb{Z}_m \times \mathbb{Z}_n \cong \mathbb{Z}_{mn}$이고, 순환군의 직곱의 (3)에 의해 $\gcd(m, n) = 1$이다.

(2) $m, n \ge 2$이므로 $mn \ge 4$이고, [[ring-examples|환의 예]]의 (3)에 의해 $\mathbb{Z}_m$, $\mathbb{Z}_n$, $\mathbb{Z}_{mn}$은 단위원을 갖는 가환환이다. 환의 직곱의 (2)에 의해 $\mathbb{Z}_m \times \mathbb{Z}_n$의 단위원은 $([1]_m, [1]_n) = \theta([1]_{mn})$이다. $P \in \mathbb{Z}_{mn}^{\times}$이고 $PQ = [1]_{mn}$이면 $\theta(P)\theta(Q) = \theta(PQ) = \theta([1]_{mn})$이고, 곱셈이 가환이므로 $\theta(P)$는 가역원이다. 환 준동형의 (6)의 (iii)에 의해 $\theta^{-1}$도 환 동형사상이고 $\theta^{-1}([1]_m, [1]_n) = [1]_{mn}$이므로, 같은 논법으로 $\theta^{-1}$은 가역원을 가역원으로 보낸다. 따라서 $\theta$를 $\mathbb{Z}_{mn}^{\times}$로 제한한 것은 $(\mathbb{Z}_m \times \mathbb{Z}_n)^{\times}$로의 전단사이고, 환의 직곱의 (6)에 의해 $(\mathbb{Z}_m \times \mathbb{Z}_n)^{\times} = \mathbb{Z}_m^{\times} \times \mathbb{Z}_n^{\times}$이다. [[field|체]]의 (2)의 (iii)에 의해 $\mathbb{Z}_k^{\times} = U(k)$ ($k = m, n, mn$)이고, [[group-of-units-modulo-n|법 n의 단원군]]의 (5)에 의해 이것들은 유한집합이고 $|U(k)| = \varphi(k)$이다. [[number-of-elements-is-unique|원소의 개수]]의 (2)와 환의 직곱의 (6)에 의해 $|U(mn)| = |U(m)| \cdot |U(n)|$, 곧 $\varphi(mn) = \varphi(m)\varphi(n)$이다.

(3) [[polynomial-ring|다항식환]]의 (1)에 의해 $F[X]$는 단위원을 갖는 가환환이다. [[evaluation-homomorphism|대입 준동형]]의 (2)에 의해 $f$를 $f(c)$로 보내는 $\varepsilon_c : F[X] \to F$와 $f$를 $f(d)$로 보내는 $\varepsilon_d$는 $1$을 $1$로 보내는 환 준동형이다. 환의 직곱의 (4)에 의해 $\gamma$는 환 준동형이고 $\gamma(1) = (1, 1)$, $\operatorname{Ker} \gamma = \operatorname{Ker} \varepsilon_c \cap \operatorname{Ker} \varepsilon_d$이다. [[factor-theorem-for-polynomials|인수 정리]]의 (2)에 의해 $f(c) = 0$인 것은 정확히 $X - c \mid f$, 곧 $f = (X - c)q$인 $q \in F[X]$가 있을 때이므로 $\operatorname{Ker} \varepsilon_c = (X - c)F[X]$이다. 같은 방법으로 $\operatorname{Ker} \varepsilon_d = (X - d)F[X]$이다. 이 두 아이디얼을 $I$, $J$라 하자.

$c \ne d$이고 $F$가 체이므로 $d - c$는 가역원이다. $e = (d - c)^{-1}$이라 하고 $a = e(X - c)$, $b = -e(X - d)$라 하면 $a \in I$, $b \in J$이고
$$
\begin{aligned}
a + b &= e\bigl((X - c) - (X - d)\bigr) \\
&= e(d - c) = 1
\end{aligned}
$$
이다. 따라서 [[comaximal-ideals|서로소인 아이디얼]]의 (1)에 의해 $I$와 $J$는 서로소이고, 같은 항목의 (2)와 [[product-of-ideals|아이디얼의 곱]]의 (3)에 의해 $\operatorname{Ker} \gamma = I \cap J = IJ = (X - c)(X - d)F[X]$이다.

$u, v \in F$라 하자. 환의 중국인의 나머지 정리의 (1)을 상수 다항식 $r = u$, $s = v$에 쓰면 $x = ub + va = g$는 $g - u \in I$, $g - v \in J$를 만족한다. $g - u \in I = \operatorname{Ker} \varepsilon_c$이므로 $g(c) - u = 0$, 곧 $g(c) = u$이고, 같은 방법으로 $g(d) = v$이다. 따라서 $\gamma(g) = (u, v)$이고 $\gamma$는 전사이다. [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (3)에 의해 $F[X]/(X - c)(X - d)F[X] \cong F \times F$이다. 끝으로 $\gamma(f) = (u, v) = \gamma(g)$인 것은 환 준동형의 (1)에 의해 정확히 $f - g \in \operatorname{Ker} \gamma$일 때이다.
:::

## 예시와 반례

:::example[ℤ_35에서 ℤ_5 × ℤ_7로 가는 동형사상의 역함수]
$\gcd(5, 7) = 1$이므로 (1)에 의해 $\theta([k]_{35}) = ([k]_5, [k]_7)$은 환 동형사상입니다. 그 역함수를 식으로 쓰려면 $5 \cdot 3 + 7 \cdot (-2) = 1$에서 $a = 15 \in 5\mathbb{Z}$, $b = -14 \in 7\mathbb{Z}$를 잡고 [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (1)을 씁니다. 정수 $r$, $s$에 대하여 $x = -14r + 15s$는 $x - r \in 5\mathbb{Z}$, $x - s \in 7\mathbb{Z}$를 만족하므로 $\theta([x]_{35}) = ([r]_5, [s]_7)$입니다. $[-14]_{35} = [21]_{35}$이므로
$$
\theta^{-1}([r]_5, [s]_7) = [21r + 15s]_{35}
$$
입니다. 예컨대 $\theta^{-1}([2]_5, [3]_7) = [87]_{35} = [17]_{35}$이고, 실제로 $17 = 5 \cdot 3 + 2 = 7 \cdot 2 + 3$입니다. 특히 $[21]_{35}$는 $([1]_5, [0]_7)$에, $[15]_{35}$는 $([0]_5, [1]_7)$에 대응합니다.
:::

:::example[ℚ[X]에서 1과 −1에서의 값]
[[rational-numbers-field|유리수체]] $\mathbb{Q}$에서 $c = 1$, $d = -1$, $u = 2$, $v = 0$으로 (3)을 쓰면 $(d - c)^{-1} = (-2)^{-1} = -\tfrac{1}{2}$이고
$$
\begin{aligned}
g &= -\tfrac{1}{2} \cdot 0 \cdot (X - 1) \\
&\quad + \tfrac{1}{2} \cdot 2 \cdot (X + 1) \\
&= X + 1
\end{aligned}
$$
입니다. 실제로 $g(1) = 2$, $g(-1) = 0$입니다. $1$에서 값이 $2$이고 $-1$에서 값이 $0$인 다항식 전체는 $X + 1 + (X - 1)(X + 1)\mathbb{Q}[X]$이고, 예컨대 $X + 1 + (X^2 - 1) = X^2 + X$도 그 하나입니다.
:::

:::counterexample[ℤ_4와 ℤ_2 × ℤ_2는 환으로서 동형이 아니다]
$\gcd(2, 2) = 2$이므로 (1)에 의해 두 환은 동형이 아닙니다. 직접 보면, $\mathbb{Z}_2 \times \mathbb{Z}_2$의 모든 원소 $P = ([a]_2, [b]_2)$에서 $P + P = ([2a]_2, [2b]_2) = ([0]_2, [0]_2)$이지만, $\mathbb{Z}_4$에서는 $[1]_4 + [1]_4 = [2]_4 \ne [0]_4$입니다. 환 동형사상 $\mu$가 있다면 $\mu([1]_4) + \mu([1]_4) = \mu([2]_4)$는 $0$이어야 하는데, $\mu$는 단사이고 $\mu([0]_4) = 0$이므로 $[2]_4 = [0]_4$가 되어 어긋납니다. 두 환은 원소가 넷씩이어서 개수로는 구별되지 않습니다.
:::

## 확인 질문

:::check[ℤ_10에서 곱해서 자기 자신이 되는 원소는 무엇인가?]
$[0]_{10}$, $[1]_{10}$, $[5]_{10}$, $[6]_{10}$의 네 개입니다. (1)에 의해 $\theta : \mathbb{Z}_{10} \to \mathbb{Z}_2 \times \mathbb{Z}_5$는 환 동형사상이므로, $PP = P$인 것은 정확히 $\theta(P)\theta(P) = \theta(P)$일 때입니다. $\mathbb{Z}_2 \times \mathbb{Z}_5$에서 그런 원소는 성분마다 $[0]$이나 $[1]$인 네 개이고([[direct-product-of-rings|환의 직곱]]의 곱셈은 성분마다이고, $\mathbb{Z}_5$에서 $[2][2] = [4]$, $[3][3] = [4]$, $[4][4] = [1]$), $\theta([5]_{10}) = ([1]_2, [0]_5)$, $\theta([6]_{10}) = ([0]_2, [1]_5)$입니다.
:::

:::check[φ(15)는 얼마인가?]
$\gcd(3, 5) = 1$이므로 (2)에 의해 $\varphi(15) = \varphi(3)\varphi(5) = 2 \cdot 4 = 8$입니다. [[group-of-units-modulo-n|법 n의 단원군]]의 (6)과 [[field|체]]의 (2)의 (iii)에 의해 $\mathbb{Z}_3^{\times} = \{[1], [2]\}$이고 $\mathbb{Z}_5^{\times} = \{[1], [2], [3], [4]\}$이므로 짝이 $2 \cdot 4 = 8$개입니다.
:::
