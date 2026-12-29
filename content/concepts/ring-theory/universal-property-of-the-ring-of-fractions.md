---
title: 분수환의 보편 성질
title_en: Universal Property of the Ring of Fractions
aliases: [국소화의 보편 성질, universal property of localization, localizing twice]
kind: theorem
field: ring-theory
msc: ["13B30"]
level: undergrad
summary: 분모로 쓸 집합 S 의 원소를 모두 가역원으로 보내는 환 준동형 R → B 는 분수환 S⁻¹R 에서 B 로 가는 환 준동형으로 꼭 한 가지로 뻗는다. 이것으로 분수환을 알아보고, 두 번 분수를 만든 환을 한 번에 만들고, R_f 를 다항식환의 몫환으로 쓴다.
requires: [ring, field, ring-homomorphism, injective-surjective-bijective, ring-of-fractions, maximal-and-prime-ideals, ideal, quotient-ring, homomorphism-through-a-quotient-ring, polynomial-ring, evaluation-homomorphism, finite-products-in-a-commutative-ring]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Localization, Proposition 00CP, algebra.tex:1083–1108; SS′ 의 정의와 Proposition 02C6, algebra.tex:1267–1296; 절 The naive cotangent complex 의 보조정리의 증명, algebra.tex:35659–35660"
    checked: original
    note: "(1)은 Proposition 00CP 이고, 출처의 식 g(x/s) = f(x)f(s)⁻¹ 을 쓴다. 출처는 식으로 함수를 만든 뒤 하나뿐임을 보이며, 식이 잘 정해진다는 확인은 'easily checked' 라고만 적는다. 이 항목은 하나뿐임을 먼저 보이고 그 확인을 적는다. 핵의 식도 이 식에서 얻었다. (2)의 (i)은 이 식의 핵과 상을 읽은 것이고, (ii)는 같은 보편 성질을 갖는 두 대상이 동형이라는 흔한 논증이다. (4)는 출처의 Proposition 02C6 과 견줄 수 있다. 출처는 두 곱셈에 닫힌 집합 S, S′ 과 곱의 집합 SS′, S 의 S′⁻¹A 에서의 상에 대하여 (SS′)⁻¹A 가 S′ 으로, 이어서 그 상으로 두 번 분수를 만든 환과 동형이라고 하고, 이 항목은 S ⊆ T 인 경우를 다룬다. S ⊆ T 이면 ST = T 이다. (5)의 동형은 출처가 뒤의 증명에서 B[x]/(gx − 1) = B_g 로 까닭을 적지 않고 쓰는 등식이다. 이 항목은 (1)과 몫환의 성질로 증명했다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 국소화와 국소환의 진술을 끝의 경우와 인용한 번호로 다시 따지고 출처 메모를 원문과 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이고 $S$가 $0 \notin S$인 곱셈에 닫힌 집합이라 하자. 곱셈에 닫힌 집합, 분수환 $S^{-1}R$, 분수 $\frac{a}{s}$, $\lambda_S$, $R_P$, $R_f$는 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 것이다. 가역원과 $B^{\times}$는 [[field|가역원과 체]]의 것, 환 준동형과 핵은 [[ring-homomorphism|환 준동형]]의 것이다. $B$는 단위원을 갖는 가환환이고 $\theta : R \to B$는 $\theta(1) = 1$인 환 준동형이다.

1. (뻗기) $g \circ \lambda_S = \theta$인 환 준동형 $g : S^{-1}R \to B$가 있는 것은 정확히 모든 $s \in S$에서 $\theta(s) \in B^{\times}$일 때이다. 그때 이런 $g$는 정확히 하나이고, 모든 $a \in R$과 $s \in S$에서
   $$
   g\Bigl(\frac{a}{s}\Bigr) = \theta(a)\,\theta(s)^{-1}
   $$
   이다. 또 $\operatorname{Ker} g = \{\frac{a}{s} : a \in \operatorname{Ker} \theta,\ s \in S\}$이다.
2. (분수환 알아보기) 모든 $s \in S$에서 $\theta(s) \in B^{\times}$라 하고 $g$가 (1)의 것이라 하자.
   - (i) $B$의 모든 원소가 어떤 $a \in R$, $s \in S$에 대한 $\theta(a)\,\theta(s)^{-1}$이고, $\theta(a) = 0$인 모든 $a \in R$에 대하여 $ua = 0$인 $u \in S$가 있다고 하자. 그러면 $g : S^{-1}R \to B$는 환 동형사상이다.
   - (ii) 단위원을 갖는 가환환 $C$와, $\chi(1) = 1$이고 모든 $s \in S$에서 $\chi(s) \in C^{\times}$인 환 준동형 $\chi : R \to C$마다 $h \circ \theta = \chi$인 환 준동형 $h : B \to C$로서 $h(1) = 1$인 것이 정확히 하나 있다고 하자. 그러면 $g : S^{-1}R \to B$는 환 동형사상이다.
3. (분수환 사이의 준동형) $R'$이 단위원을 갖는 가환환이고, $S'$이 $0 \notin S'$인 $R'$의 곱셈에 닫힌 집합이며, $\varphi : R \to R'$이 $\varphi(1) = 1$이고 $\varphi(S) \subseteq S'$인 환 준동형이라 하자. 모든 $a \in R$과 $s \in S$에서 $\frac{a}{s}$를 $\frac{\varphi(a)}{\varphi(s)}$로 보내는 함수 $S^{-1}R \to S'^{-1}R'$이 정확히 하나 있고, 그것은 $1$을 $1$로 보내는 환 준동형이다.
4. (두 번 만든 분수) $T$가 $S \subseteq T$이고 $0 \notin T$인 $R$의 곱셈에 닫힌 집합이라 하자. $T_1 = \lambda_S(T)$는 $0$을 원소로 갖지 않는 $S^{-1}R$의 곱셈에 닫힌 집합이고, 모든 $a \in R$과 $t \in T$에서 $\frac{a}{t}$를 $\frac{a/1}{t/1}$로 보내는 함수 $T^{-1}R \to T_1^{-1}(S^{-1}R)$가 정확히 하나 있으며, 그것은 환 동형사상이다. 특히 $P$, $Q$가 $R$의 [[maximal-and-prime-ideals|소 아이디얼]]이고 $Q \subseteq P$이면 $R - P \subseteq R - Q$이므로 $R_Q \cong T_1^{-1}(R_P)$이다. 여기서 $T_1$은 $R - Q$의 $R_P$에서의 상이다.
5. ($R_f$를 다항식으로) $f \in R$이고 $0$ 이상인 모든 정수 $n$에서 $f^n \ne 0$이면, [[polynomial-ring|다항식환]] $R[X]$의 아이디얼 $J = (fX - 1)R[X]$에 대하여 $R_f \cong R[X]/J$이다. 더 자세히, $R[X]$에서 $R_f$로 가는 환 준동형으로서 $a \in R$을 $\frac{a}{1}$로, $X$를 $\frac{1}{f}$로 보내는 것은 전사이고 그 핵은 $J$이다.
:::

:::english
Let $R$ be a commutative ring with unity and let $S$ be a multiplicative subset with $0 \notin S$. Multiplicative subsets, the ring of fractions $S^{-1}R$, fractions $\frac{a}{s}$, $\lambda_S$, $R_P$ and $R_f$ are as in multiplicative sets and rings of fractions. Units and $B^{\times}$ are as in units and fields, and ring homomorphisms and kernels are as in ring homomorphisms. $B$ is a commutative ring with unity and $\theta : R \to B$ is a ring homomorphism with $\theta(1) = 1$.

1. (Extension) There is a ring homomorphism $g : S^{-1}R \to B$ with $g \circ \lambda_S = \theta$ exactly when $\theta(s) \in B^{\times}$ for all $s \in S$. In that case such a $g$ is unique, and for all $a \in R$ and $s \in S$
   $$
   g\Bigl(\frac{a}{s}\Bigr) = \theta(a)\,\theta(s)^{-1}.
   $$
   Moreover $\operatorname{Ker} g = \{\frac{a}{s} : a \in \operatorname{Ker} \theta,\ s \in S\}$.
2. (Recognizing rings of fractions) Suppose $\theta(s) \in B^{\times}$ for all $s \in S$, and let $g$ be as in (1).
   - (i) Suppose that every element of $B$ is $\theta(a)\,\theta(s)^{-1}$ for some $a \in R$, $s \in S$, and that for every $a \in R$ with $\theta(a) = 0$ there is $u \in S$ with $ua = 0$. Then $g : S^{-1}R \to B$ is a ring isomorphism.
   - (ii) Suppose that for every commutative ring $C$ with unity and every ring homomorphism $\chi : R \to C$ with $\chi(1) = 1$ and $\chi(s) \in C^{\times}$ for all $s \in S$, there is exactly one ring homomorphism $h : B \to C$ with $h(1) = 1$ and $h \circ \theta = \chi$. Then $g : S^{-1}R \to B$ is a ring isomorphism.
3. (Homomorphisms between rings of fractions) Let $R'$ be a commutative ring with unity, let $S'$ be a multiplicative subset of $R'$ with $0 \notin S'$, and let $\varphi : R \to R'$ be a ring homomorphism with $\varphi(1) = 1$ and $\varphi(S) \subseteq S'$. There is exactly one function $S^{-1}R \to S'^{-1}R'$ sending $\frac{a}{s}$ to $\frac{\varphi(a)}{\varphi(s)}$ for all $a \in R$ and $s \in S$, and it is a ring homomorphism sending $1$ to $1$.
4. (Fractions made twice) Let $T$ be a multiplicative subset of $R$ with $S \subseteq T$ and $0 \notin T$. Then $T_1 = \lambda_S(T)$ is a multiplicative subset of $S^{-1}R$ not containing $0$, and there is exactly one function $T^{-1}R \to T_1^{-1}(S^{-1}R)$ sending $\frac{a}{t}$ to $\frac{a/1}{t/1}$ for all $a \in R$ and $t \in T$; it is a ring isomorphism. In particular, if $P$ and $Q$ are prime ideals of $R$ with $Q \subseteq P$, then $R - P \subseteq R - Q$, so $R_Q \cong T_1^{-1}(R_P)$, where $T_1$ is the image of $R - Q$ in $R_P$.
5. ($R_f$ by polynomials) If $f \in R$ and $f^n \ne 0$ for all integers $n \ge 0$, then for the ideal $J = (fX - 1)R[X]$ of the polynomial ring $R[X]$ we have $R_f \cong R[X]/J$. More precisely, the ring homomorphism from $R[X]$ to $R_f$ sending $a \in R$ to $\frac{a}{1}$ and $X$ to $\frac{1}{f}$ is surjective with kernel $J$.
:::

## 직관

분수환은 $S$의 원소에 역원을 붙이는 일만 하고 그 밖의 일은 하지 않은 환입니다. (1)이 이것을 준동형으로 말합니다. $\theta : R \to B$가 $S$의 원소를 이미 가역원으로 보내고 있다면, $\frac{a}{s}$가 갈 곳은 $\theta(a)\theta(s)^{-1}$밖에 없고 그렇게 정하면 됩니다. 통역에 비유하면, 낱말의 뜻이 모두 정해진 두 언어 사이에서 문장의 뜻은 따로 정할 필요가 없는 것과 비슷합니다. 비유와 달리 여기서는 같은 분수를 다르게 쓴 두 표현이 같은 값을 주는지 확인해야 합니다. 분수의 같음에 들어 있는 $u \in S$가 $\theta(u)$라는 가역원이 되므로 지울 수 있습니다.

(2)는 거꾸로, 어떤 환이 분수환인지 알아보는 도구입니다. 모든 원소가 분수 꼴이고, $0$으로 가는 원소는 $S$의 원소가 이미 죽이던 것뿐이면 됩니다. (4)에서 분모를 두 번에 걸쳐 늘려도 한 번에 늘린 것과 같다는 것을 이것으로 확인합니다.

(5)는 역원을 붙이는 다른 방법입니다. 새 문자 $X$를 붙이고 $fX = 1$이라는 관계를 강제한 환이 $R[X]/(fX - 1)R[X]$입니다. $X$가 $\frac{1}{f}$의 이름이 됩니다.

## 증명

:::idea
$g$는 $g(\frac{a}{s})\theta(s) = \theta(a)$를 만족해야 하므로 식이 정해진다. 그 식이 분수의 표현에 상관없다는 것만 보이면 된다. 나머지는 $g$의 핵과 상을 읽는 일이다.
:::

:::hint
(1) $\frac{a}{s} = \frac{b}{t}$이면 $u(at - bs) = 0$인 $u \in S$가 있습니다. 여기에 $\theta$를 적용해 보세요.
:::

:::hint
(5) 몫환 $R[X]/J$에서 $f$의 상은 가역원입니다. (1)로 $R_f \to R[X]/J$를 만들고, 반대 방향의 준동형과 합성해 보세요.
:::

:::proof
**1.** $g \circ \lambda_S = \theta$인 환 준동형 $g$가 있다고 하자. $g(1) = g(\lambda_S(1)) = \theta(1) = 1$이고, $s \in S$이면 $g(\frac{1}{s})\,\theta(s) = g(\frac{1}{s} \cdot \frac{s}{1}) = g(1) = 1$이므로 $\theta(s) \in B^{\times}$이고 $g(\frac{1}{s}) = \theta(s)^{-1}$이다. 따라서 $g(\frac{a}{s}) = g(\frac{a}{1})\,g(\frac{1}{s}) = \theta(a)\,\theta(s)^{-1}$이고, 이런 $g$는 많아야 하나이다.

거꾸로 모든 $s \in S$에서 $\theta(s) \in B^{\times}$라 하자. $\frac{a}{s} = \frac{b}{t}$이면 $u(at - bs) = 0$인 $u \in S$가 있어 $\theta(u)\bigl(\theta(a)\theta(t) - \theta(b)\theta(s)\bigr) = 0$이고, $\theta(u)$가 가역원이므로 $\theta(a)\theta(t) = \theta(b)\theta(s)$, 곧 $\theta(a)\theta(s)^{-1} = \theta(b)\theta(t)^{-1}$이다. 따라서 식으로 함수 $g$가 정해진다. $\theta(st)^{-1} = \theta(s)^{-1}\theta(t)^{-1}$이므로
$$
\begin{aligned}
&g\Bigl(\frac{at + bs}{st}\Bigr) \\
&\quad = \bigl(\theta(a)\theta(t) + \theta(b)\theta(s)\bigr)\theta(s)^{-1}\theta(t)^{-1} \\
&\quad = g\Bigl(\frac{a}{s}\Bigr) + g\Bigl(\frac{b}{t}\Bigr)
\end{aligned}
$$
이고 $g(\frac{ab}{st}) = g(\frac{a}{s})\,g(\frac{b}{t})$이다. $g(\frac{a}{1}) = \theta(a)\theta(1)^{-1} = \theta(a)$이다.

$g(\frac{a}{s}) = 0$인 것은 $\theta(s)^{-1}$이 가역원이므로 정확히 $\theta(a) = 0$일 때이다. 따라서 핵은 진술의 집합이다.

**2.** (i) 첫 가정에 의해 $g$는 전사이다. $g(\frac{a}{s}) = 0$이면 $\theta(a) = 0$이고, $ua = 0$인 $u \in S$가 있으므로 $\frac{a}{s} = 0$이다([[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 (3)의 (ii)). 따라서 $\operatorname{Ker} g = \{0\}$이고 $g$는 단사이다([[ring-homomorphism|환 준동형]]의 (2)).

(ii) $C = S^{-1}R$, $\chi = \lambda_S$에 가정을 쓰면 $h \circ \theta = \lambda_S$이고 $h(1) = 1$인 환 준동형 $h : B \to S^{-1}R$이 있다. $h \circ g : S^{-1}R \to S^{-1}R$은 $(h \circ g) \circ \lambda_S = h \circ \theta = \lambda_S$를 만족한다. 항등함수도 그러하므로 (1)의 유일성을 $\lambda_S : R \to S^{-1}R$에 쓰면 $h \circ g$는 항등함수이다. $g \circ h : B \to B$는 $(g \circ h) \circ \theta = g \circ \lambda_S = \theta$이고 $1$을 $1$로 보낸다. 항등함수도 그러하므로 가정의 유일성을 $C = B$, $\chi = \theta$에 쓰면 $g \circ h$는 항등함수이다. 따라서 $g$는 [[injective-surjective-bijective|전단사]]이다.

**3.** $\theta = \lambda_{S'} \circ \varphi : R \to S'^{-1}R'$은 $1$을 $1$로 보내는 환 준동형이고, $s \in S$이면 $\varphi(s) \in S'$이므로 $\theta(s)$는 가역원이며 그 역원은 $\frac{1}{\varphi(s)}$이다(분수환의 (4)의 (ii)). (1)의 $g$는 $g(\frac{a}{s}) = \frac{\varphi(a)}{1} \cdot \frac{1}{\varphi(s)} = \frac{\varphi(a)}{\varphi(s)}$이다. 값이 모두 정해져 있으므로 이런 함수는 하나뿐이다.

**4.** $\lambda_S(1) = 1$이고 $\lambda_S(t)\lambda_S(t') = \lambda_S(tt')$이므로 $T_1$은 곱셈에 닫힌 집합이다. $t \in T$에서 $\frac{t}{1} = 0$이면 $ut = 0$인 $u \in S \subseteq T$가 있어 $0 = ut \in T$가 되므로 $0 \notin T$에 어긋난다. 따라서 $0 \notin T_1$이다.

$B = T_1^{-1}(S^{-1}R)$로 두고, 환 준동형 $\theta = \lambda_{T_1} \circ \lambda_S : R \to B$와 곱셈에 닫힌 집합 $T$에 (2)의 (i)을 쓴다. $t \in T$이면 $\theta(t) = \frac{t/1}{1}$은 가역원이고, 그 역원은 $\frac{1}{t/1}$이다. $B$의 원소는 $\frac{a/s}{t/1}$($a \in R$, $s \in S$, $t \in T$)이고, 분자와 분모에 $\frac{s}{1} \in T_1$을 곱하면
$$
\frac{a/s}{t/1} = \frac{a/1}{(st)/1} = \theta(a)\,\theta(st)^{-1}
$$
이며 $st \in T$이다. $\theta(a) = 0$이면 $\frac{t}{1} \cdot \frac{a}{1} = 0$인 $t \in T$가 있고, 다시 $uta = 0$인 $u \in S$가 있으며 $ut \in T$이다. 따라서 (2)의 (i)이 동형사상 $g : T^{-1}R \to B$를 주고 $g(\frac{a}{t}) = \theta(a)\theta(t)^{-1} = \frac{a/1}{t/1}$이다. 값이 모두 정해져 있으므로 이런 함수는 하나뿐이다. 마지막 문장은 $S = R - P$, $T = R - Q$인 경우이다.

**5.** [[evaluation-homomorphism|대입 준동형]]의 (6)을 $\lambda_S : R \to R_f$와 원소 $\frac{1}{f}$에 쓰면, $a \in R$을 $\frac{a}{1}$로, $X$를 $\frac{1}{f}$로 보내는 환 준동형 $\rho : R[X] \to R_f$가 있고 $\rho(1) = 1$이다. $\rho(aX^n) = \frac{a}{f^n}$이므로 $\rho$는 전사이다. $\rho(fX - 1) = \frac{f}{1} \cdot \frac{1}{f} - 1 = 0$이므로 $J \subseteq \operatorname{Ker} \rho$이고, [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (1)에 의해 $\bar\rho(p + J) = \rho(p)$인 환 준동형 $\bar\rho : R[X]/J \to R_f$가 있다.

$\rho(1) = 1 \ne 0$이므로 $1 \notin J$이고 $J$는 진아이디얼이다. 따라서 $R[X]/J$는 단위원 $1 + J$를 갖는 가환환이다([[quotient-ring|몫환]]의 (4)). $a \in R$을 상수 다항식의 잉여류 $a + J$로 보내는 환 준동형을 $\theta : R \to R[X]/J$라 하자. $\theta(f)(X + J) = fX + J = 1 + J$이므로 $\theta(f)$는 가역원이고, 모든 $n \ge 0$에서 $\theta(f^n)$도 가역원이며 그 역원은 $X^n + J$이다. (1)에 의해 $g(\frac{a}{f^n}) = aX^n + J$인 환 준동형 $g : R_f \to R[X]/J$가 있다.

$p = \sum_{k=0}^{N} a_k X^k$이면 $g(\rho(p)) = \sum_{k=0}^{N} g(\frac{a_k}{f^k}) = \sum_{k=0}^{N} (a_k X^k + J) = p + J$이다. 따라서 $\rho(p) = 0$이면 $p \in J$이고, $\operatorname{Ker} \rho = J$이다. 곧 $\bar\rho$는 단사이고(몫환을 거치는 환 준동형의 (2)) 전사이므로 환 동형사상이다.
:::

## 예시와 반례

:::example[ℤ 의 분수환에서 ℤ₃ 으로 가는 준동형]
$S = \{2^n : n \ge 0\}$이고 $\theta : \mathbb{Z} \to \mathbb{Z}_3$이 $\theta(k) = [k]$라 합시다. $[2]$는 $[2][2] = [1]$이므로 가역원이고 모든 $[2^n]$도 그렇습니다. (1)에 의해 $g(\frac{a}{2^n}) = [a][2]^{-n}$인 환 준동형 $g : S^{-1}\mathbb{Z} \to \mathbb{Z}_3$이 있습니다. $[2]^{-1} = [2]$이므로 $g(\frac{5}{4}) = [5][2][2] = [20] = [2]$입니다. $\frac{5}{4} = \frac{10}{8}$이고 $g(\frac{10}{8}) = [10][2][2][2] = [80] = [2]$로 같은 값이 나옵니다. 핵은 $\frac{a}{2^n}$ 가운데 $3 \mid a$인 것입니다.
:::

:::example[ℤ₆ 에서 문자를 붙여 역원 만들기]
$R = \mathbb{Z}_6$, $f = [2]$이면 $f^n$은 $[1], [2], [4]$ 가운데 하나이므로 $0$이 아닙니다. (5)에 의해 $R_f \cong \mathbb{Z}_6[X]/([2]X - [1])\mathbb{Z}_6[X]$이고, [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 (8)에 의해 이 환은 $\mathbb{Z}_3$과 동형입니다. 실제로 몫환에서 $[2]X = [1]$이므로 양변에 $[3]$을 곱하면 $[0] = [3]$이 되고, $X = [4]X - [3]X = [2]([2]X) - [0] = [2]$가 되어 잉여류는 $[0], [1], [2]$의 것뿐입니다.
:::

:::counterexample[S 의 원소가 가역원으로 가지 않는 준동형]
$S = \mathbb{Z} - \{0\}$이고 $\theta : \mathbb{Z} \to \mathbb{Z}_3$이 $\theta(k) = [k]$이면, $3 \in S$이지만 $\theta(3) = [0]$은 가역원이 아닙니다. (1)에 의해 $S^{-1}\mathbb{Z}$에서 $\mathbb{Z}_3$으로 뻗는 환 준동형은 없습니다. $g(\frac{1}{3})\,g(\frac{3}{1}) = 1$이어야 하는데 $g(\frac{3}{1}) = [0]$이기 때문입니다.
:::

:::counterexample[거듭제곱이 0 이 되는 f]
$R = \mathbb{Z}_4$, $f = [2]$이면 $f^2 = [0]$이므로 (5)의 가정이 깨집니다. $fX - 1$의 배수 $([2]X - [1])([2]X + [1]) = [4]X^2 - [1] = -[1]$이 $J$에 속하므로 $J = R[X]$이고, 몫환은 영환입니다.
:::

## 확인 질문

:::check[g 가 λ_S 와 합성해 θ 가 된다는 조건만으로 g(1/s) 의 값이 정해지는 까닭은 무엇인가?]
$g(\frac{1}{s})\,g(\frac{s}{1}) = g(1) = 1$이고 $g(\frac{s}{1}) = \theta(s)$이므로, $g(\frac{1}{s})$는 $\theta(s)$의 역원입니다. 가환환에서 역원은 하나뿐입니다.
:::

:::check[S 가 2 의 거듭제곱 전체, T 가 6 의 거듭제곱과 2 의 거듭제곱의 곱 전체일 때 T⁻¹ℤ 를 S⁻¹ℤ 에서 만들 수 있는가?]
그렇습니다. $1 \in T$이고 $T$는 곱셈에 닫혀 있으며 $S \subseteq T$, $0 \notin T$이므로 (4)가 적용됩니다. $S^{-1}\mathbb{Z}$에서 $\frac{t}{1}$($t \in T$)들을 다시 분모로 허락하면 됩니다. $\frac{5}{12}$는 $\frac{5/1}{12/1}$로 갑니다.
:::
