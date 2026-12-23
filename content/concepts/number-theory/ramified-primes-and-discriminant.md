---
title: 분기하는 소수와 판별식
title_en: Ramified Primes and the Discriminant
aliases: [분기하는 소수는 판별식을 나누는 소수이다, 데데킨트의 판별식 정리, Dedekind discriminant theorem, discriminant detects ramification]
kind: theorem
field: number-theory
msc: ["11R29", "11S15"]
level: undergrad
summary: "소수 p 가 수체 K 에서 분기하는 것은 정확히 p 가 판별식 Δ_K 를 나눌 때이다. 따라서 분기하는 소수는 유한 개이고, 원시원의 거듭제곱의 판별식을 나누지 않는 소수는 분기하지 않는다."
requires: [number-field, norm-and-trace-in-a-number-field, ring-of-integers-of-a-number-field, integral-basis, discriminant-of-a-basis, discriminant-of-a-number-field, discriminant-of-a-power-basis, discriminant-and-index, norm-of-an-ideal, factorization-into-prime-ideals, primes-above-a-rational-prime, trace-form-of-a-finite-field, dedekind-factorization-theorem, vector-space-over-a-field, basis-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, invariant-subspace-over-a-field, trace-of-linear-map-over-a-field, trace-on-subspace-and-quotient, determinant-over-a-commutative-ring, determinant-over-a-field, matrix-over-a-ring, product-of-finitely-many-ideals, comaximal-ideals, chinese-remainder-theorem-for-rings, quotient-ring, homomorphism-through-a-quotient-ring, maximal-and-prime-ideals, evaluation-homomorphism, prime-number, field, quadratic-field, splitting-of-primes, integral-basis-of-cubic-fields]
proof: full
sources:
  - ref: chen-napkin
    loc: "Ramification theory 장, Primes ramify if and only if they divide Δ_K 절, alg-NT/ramification.tex:47–79; The Frobenius element 장, Application: Quadratic reciprocity 절의 연습문제 alg-NT/frobenius.tex:418–424"
    checked: original
    note: "69–73행의 정리가 (4)이다. 출처는 정수환이 원소 하나로 생성되는 경우에만 최소다항식이 법 p 로 중근을 갖는 것으로 까닭을 설명하고(53–63행), 일반의 경우는 증명하지 않는다. 79행은 분기하는 소수가 유한 개라는 것이다. 74–78행의 예는 가우스 정수에서 분기하는 소수가 2 뿐이라는 것이고, 예시 '대각합의 표로 보는 분기'가 같은 체이다. frobenius.tex 의 연습문제는 부분체에서 분기하는 소수가 큰 체에서도 분기한다는 것을 원분체와 그 이차 부분체에 쓰게 하며, 그 사실이 (5)의 (iii)이다."
  - ref: stein-algebraic-number-theory
    loc: "4.3.3소절 Finding a p-Maximal Order, Theorem 4.3.5 (Pohst-Zassenhaus) p.57; 4.3.4소절, Algorithm 4.3.9 의 2단계 p.59; 6.2절, Example 6.2.8 과 Example 6.2.9 p.74; 9.2.1소절 Quadratic Extensions, pp.102–103; 7.1절 끝, Corollary 7.1.9 뒤의 문단 p.83; 20장 Exercises, 연습문제 36, p.206"
    checked: original
    note: "9.2.1소절은 최소다항식이 법 p 로 중근을 갖는 것과 분기를 견준 뒤 괄호 안에 'In fact, the ramified primes are exactly the ones that divide the discriminant.' 라고 적는다. p.83 의 문단도 이 정리를 적고, 유리수체가 아닌 수체에는 분기하는 소수가 있다는 결론을 끌어낸다(인쇄된 조건은 'd | dK' 이고 d 는 p 로 읽어야 한다). 증명은 두 곳 모두 적지 않고, 연습문제 36 이 이 정리의 증명을 묻는다. Theorem 4.3.5 의 진술에 나오는 I_p, 곧 어떤 거듭제곱이 p 가 생성하는 아이디얼에 드는 원소 전체는 (3)의 (i)의 x 전체와 같은 것이다. Algorithm 4.3.9 의 2단계는 그런 원소 전체가 p 를 나누는 소 아이디얼을 중복 없이 곱한 것이라고 적는다. 같은 9.2.1소절은 분기하는 소수가 유한 개임을 최소다항식의 중근으로 설명한다. Example 6.2.8 은 √5 의 판별식 20 과 지표 2 를 셈한 것으로 반례 '원시원의 판별식을 나누지만 분기하지 않는 소수'와 같은 셈이고, Example 6.2.9 는 세제곱근 2 를 붙인 체의 판별식을 다루어 예시 '세 삼차체에서 분기하는 소수'의 둘째 체와 같다(출처는 대각합의 행렬의 행렬식을 108 로 적는데, 적힌 행렬의 행렬식은 −108 이다)."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수, 원시원은 [[number-field|수체]]의 것이고, 대각합 $\operatorname{Tr}_K$는 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]], 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 정수 기저는 [[integral-basis|정수 기저의 존재]], $\operatorname{disc}_K$는 [[discriminant-of-a-basis|수체의 원소의 열의 판별식]], $\Delta_K$는 [[discriminant-of-a-number-field|수체의 판별식]]의 것이다. "분기한다"와 아래의 소수는 [[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]]의 것이다. $L(V, V)$와 영사상 $o$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 선형사상의 대각합은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다. 정수 $c$의 $\mathbb{Z}_p$에서의 류를 $[c]$로 쓴다. $p \cdot 1 = 0$인 가환환을 $\mathbb{Z}_p$ 위의 벡터공간으로 보는 법은 [[trace-form-of-a-finite-field|유한체의 곱셈의 대각합]]의 (4)의 (i)의 것이다.

1. (거듭제곱이 영사상인 선형사상) $V$가 [[field|체]] $F$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이고 $T \in L(V, V)$이며, $T$를 $m$번 합성한 것이 영사상인 자연수 $m$이 있으면 $\operatorname{tr} T = 0$이다.

아래에서 $K$는 차수가 $n$인 수체이고 $p$는 [[prime-number|소수]]이며, $w_1, \dots, w_n$은 $K$의 정수 기저이다. 가환환 $\mathcal{O}_K/\iota(p)\mathcal{O}_K$를 $B$로 쓴다. $B$에서 $p \cdot 1 = 0$이다.

2. (법 $p$의 대각합) $w_1 + \iota(p)\mathcal{O}_K, \dots, w_n + \iota(p)\mathcal{O}_K$는 $\mathbb{Z}_p$ 위의 벡터공간 $B$의 기저이다. $x \in \mathcal{O}_K$이면 $x + \iota(p)\mathcal{O}_K$를 곱하는 사상 $B \to B$의 $\mathbb{Z}_p$ 위의 대각합은 $[\operatorname{Tr}_K(x)]$이다.
3. (두 판정)
   - (i) $x \in \mathcal{O}_K$에 대하여, 아래의 소수가 $p$인 모든 소 아이디얼에 $x$가 속하는 것은 정확히 $x^m \in \iota(p)\mathcal{O}_K$인 자연수 $m$이 있을 때이다. $p$가 $K$에서 분기하는 것은 정확히 이런 $x$ 가운데 $\iota(p)\mathcal{O}_K$에 속하지 않는 것이 있을 때이다.
   - (ii) $p \mid \Delta_K$인 것은 정확히, $x \notin \iota(p)\mathcal{O}_K$이고 모든 $y \in \mathcal{O}_K$에서 $p \mid \operatorname{Tr}_K(xy)$인 $x \in \mathcal{O}_K$가 있을 때이다.
4. (분기와 판별식) $p$가 $K$에서 분기하는 것은 정확히 $p \mid \Delta_K$일 때이다.
5. (따름)
   - (i) $K$에서 분기하는 소수는 유한 개이다. $n = 1$이면 하나도 없다.
   - (ii) $\alpha \in \mathcal{O}_K$가 $K$의 원시원이고 $p \nmid \operatorname{disc}_K(1, \alpha, \dots, \alpha^{n-1})$이면 $p$는 $K$에서 분기하지 않는다. 이때 $p \nmid [\mathcal{O}_K : \iota(\mathbb{Z})[\alpha]]$이고, $\alpha$의 최소다항식을 법 $p$로 줄인 다항식은 서로 다른 모닉 기약 다항식의 곱이다.
   - (iii) $M$이 수체이고 $M \subseteq K$이며 $p$가 $M$에서 분기하면 $p$는 $K$에서 분기한다.
6. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면, (4)는 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 (7)의 첫 문장과 같은 말이다.
:::

:::english
Number fields, the trace $\operatorname{Tr}_K$, the ring of integers $\mathcal{O}_K$, integral bases, $\operatorname{disc}_K$, $\Delta_K$, ramification, the prime below a prime ideal, and traces of linear maps are as in the corresponding entries. The class of an integer $c$ in $\mathbb{Z}_p$ is written $[c]$. A commutative ring with $p \cdot 1 = 0$ is regarded as a vector space over $\mathbb{Z}_p$ as in the entry on traces of multiplication in finite fields.

1. (Linear maps with a zero power) If $V$ is a finite-dimensional vector space over a field $F$, $T \in L(V, V)$, and the $m$-fold composite of $T$ is the zero map for some positive integer $m$, then $\operatorname{tr} T = 0$.

Below, $K$ is a number field of degree $n$, $p$ is a prime number, and $w_1, \dots, w_n$ is an integral basis of $K$. The commutative ring $\mathcal{O}_K/\iota(p)\mathcal{O}_K$ is written $B$. In $B$ we have $p \cdot 1 = 0$.

2. (Traces modulo $p$) The list $w_1 + \iota(p)\mathcal{O}_K, \dots, w_n + \iota(p)\mathcal{O}_K$ is a basis of the vector space $B$ over $\mathbb{Z}_p$. If $x \in \mathcal{O}_K$, the trace over $\mathbb{Z}_p$ of the multiplication $B \to B$ by $x + \iota(p)\mathcal{O}_K$ is $[\operatorname{Tr}_K(x)]$.
3. (Two criteria)
   - (i) An element $x \in \mathcal{O}_K$ lies in every prime ideal whose prime below is $p$ exactly when $x^m \in \iota(p)\mathcal{O}_K$ for some positive integer $m$. The prime $p$ ramifies in $K$ exactly when some such $x$ is not in $\iota(p)\mathcal{O}_K$.
   - (ii) $p \mid \Delta_K$ exactly when there is $x \in \mathcal{O}_K$ with $x \notin \iota(p)\mathcal{O}_K$ and $p \mid \operatorname{Tr}_K(xy)$ for every $y \in \mathcal{O}_K$.
4. (Ramification and the discriminant) $p$ ramifies in $K$ exactly when $p \mid \Delta_K$.
5. (Consequences)
   - (i) Only finitely many primes ramify in $K$. If $n = 1$, there are none.
   - (ii) Let $\alpha \in \mathcal{O}_K$ be a primitive element of $K$ with $p \nmid \operatorname{disc}_K(1, \alpha, \dots, \alpha^{n-1})$. Then $p$ does not ramify in $K$. Moreover $p \nmid [\mathcal{O}_K : \iota(\mathbb{Z})[\alpha]]$, and the reduction modulo $p$ of the minimal polynomial of $\alpha$ is a product of distinct monic irreducible polynomials.
   - (iii) If $M$ is a number field with $M \subseteq K$ and $p$ ramifies in $M$, then $p$ ramifies in $K$.
6. (Quadratic fields) If $d$ is a squarefree integer other than $1$ and $K = \iota(\mathbb{Q})(\sqrt{d})$, then (4) says the same as the first sentence of (7) in the entry on primes in quadratic rings of integers.
:::

## 직관

정수환이 $\iota(\mathbb{Z})[\alpha]$ 꼴이면 이 정리는 거의 눈에 보입니다. 소수 $p$의 분해는 최소다항식 $g$를 법 $p$로 인수분해한 꼴이고, 분기한다는 것은 같은 인수가 되풀이된다는 것입니다. 다항식에 되풀이되는 인수가 있는지 알려 주는 수가 판별식이므로, $p$가 분기하는 것은 판별식이 법 $p$로 $0$이 되는 것입니다.

그런데 그런 $\alpha$가 없는 수체도 있습니다. 그래서 증명은 다항식 대신 대각합을 봅니다. $p$로 나눈 나머지만 남긴 환 $\mathcal{O}_K/\iota(p)\mathcal{O}_K$를 생각합시다. $p$가 분기하면 이 환에는 $0$이 아니면서 거듭제곱하면 $0$이 되는 원소가 있습니다. 그런 원소에는 무엇을 곱해도 대각합이 $0$이어서, 대각합으로 만든 표 $(\operatorname{Tr}_K(w_j w_k))$로는 $0$과 구별할 수 없습니다. 표의 행렬식이 판별식이므로 판별식은 법 $p$로 $0$입니다.

반대로 분기하지 않으면 이 환은 유한체 몇 개를 나란히 놓은 것과 같습니다. 유한체에서는 $0$이 아닌 원소마다 대각합을 $0$이 아니게 하는 짝이 있으므로 표의 행렬식은 $0$이 아닙니다.

## 증명

:::idea
$\operatorname{Tr}_K$를 법 $p$로 본 것이 $B$에서의 곱셈의 대각합이다. 분기하면 $B$에 거듭제곱이 $0$인 원소가 있고 그 배수의 대각합은 모두 $0$이다. 분기하지 않으면 중국인의 나머지 정리로 소 아이디얼 하나만 남겨 유한체의 대각합으로 옮긴다.
:::

:::hint
(1)은 $\operatorname{Ker} T$로 나눈 몫공간에서 $m$이 하나 줄어드는 것을 본다.
:::

:::hint
(4)에서 분기하지 않는데 $p \mid \Delta_K$라고 가정하자. (3)의 (ii)의 $x$가 속하지 않는 소 아이디얼 $P_i$를 잡고, $P_i$를 법으로 $1$이고 나머지 소 아이디얼에 드는 $z$를 $xy$에 곱한다.
:::

:::proof
**(1)** $m$에 대한 귀납으로 보인다. $m = 1$이면 $T = o$이고 $\operatorname{tr} o = 0$이다(체 위의 선형사상의 대각합의 (3)의 (iii)). $m$에서 성립한다고 하고 $T$를 $m + 1$번 합성한 것이 영사상이라 하자. $W = \operatorname{Ker} T$는 $T$-불변이고 $T|_W$는 영사상이다. [[trace-on-subspace-and-quotient|부분공간과 몫공간의 대각합]]의 (2)에 의해 유도하는 사상 $\bar{T} : V/W \to V/W$에 대하여 $\operatorname{tr} T = \operatorname{tr}(T|_W) + \operatorname{tr} \bar{T} = \operatorname{tr} \bar{T}$이다. $v \in V$에 $T$를 $m$번 쓴 값을 $v'$이라 하면 $Tv' = 0$이므로 $v' \in W$이고, $\bar{T}$를 $m$번 쓰면 $v + W$는 $v' + W = W$로 간다. 곧 $\bar{T}$를 $m$번 합성한 것은 영사상이고, 귀납 가정에 의해 $\operatorname{tr} \bar{T} = 0$이다.

**(2)** $\bar{x} = x + \iota(p)\mathcal{O}_K$로 쓰자. 정수 $c$와 $x \in \mathcal{O}_K$에 대하여 $[c]\bar{x} = c \cdot \bar{x}$는 $\iota(c)x$의 류이다. $\mathcal{O}_K$의 원소는 $w_1, \dots, w_n$의 정수 계수 일차결합이므로 $\bar{w}_1, \dots, \bar{w}_n$은 $B$를 생성한다. $\sum_{k=1}^{n} [c_k]\bar{w}_k = 0$이면 $\sum_{k=1}^{n} \iota(c_k)w_k = \iota(p)y$인 $y \in \mathcal{O}_K$가 있고, $y = \sum_{k=1}^{n} \iota\bigl(\frac{c_k}{p}\bigr)w_k$이므로 정수 기저의 존재의 (4)의 (ii)에 의해 모든 $\frac{c_k}{p}$가 정수, 곧 $[c_k] = 0$이다. 따라서 이 열은 기저이다.

$x \in \mathcal{O}_K$이면 $x w_k \in \mathcal{O}_K$이므로 $x w_k = \sum_{j=1}^{n} \iota(c_{j,k})w_j$인 정수 $c_{j,k}$가 있다. $w_1, \dots, w_n$은 $K$의 기저이기도 하므로 대각합의 정의에서 $\operatorname{Tr}_K(x) = \sum_{j=1}^{n} c_{j,j}$이다. $B$에서 $\bar{x}\,\bar{w}_k = \sum_{j=1}^{n} [c_{j,k}]\bar{w}_j$이므로 $\bar{x}$를 곱하는 사상의 대각합은 $\sum_{j=1}^{n} [c_{j,j}] = [\operatorname{Tr}_K(x)]$이다.

**(3)** 아래의 소수가 $p$인 소 아이디얼을 겹치지 않게 모두 늘어놓은 열을 $P_1, \dots, P_g$라 하고 $e_i = e_{P_i}$라 하면 $\iota(p)\mathcal{O}_K = P_1^{e_1} \cdots P_g^{e_g}$이다.

(i) $x$가 모든 $P_i$에 속하면 $m = e_1 + \cdots + e_g$에 대하여 $x^m \in P_1^{e_1} \cdots P_g^{e_g} = \iota(p)\mathcal{O}_K$이다. 거꾸로 $x^m \in \iota(p)\mathcal{O}_K$이면 모든 $i$에서 $x^m \in P_i$이고 $P_i$가 소 아이디얼이므로 $x \in P_i$이다.

$J = P_1 \cdots P_g$라 하자. $x$가 모든 $P_i$에 속하는 것은 $x \in J$와 같다. $x \in J$이면 $J \subseteq P_i$이므로 $x \in P_i$이다. 거꾸로 $x \ne 0$이 모든 $P_i$에 속하면 $x\mathcal{O}_K \subseteq P_i$이므로 [[factorization-into-prime-ideals|아이디얼의 유일 인수분해]]의 (3)의 (iii)에 의해 각 $P_i$가 $x\mathcal{O}_K$의 분해에 한 번 이상 나오고, 같은 (3)의 (ii)에 의해 $x\mathcal{O}_K \subseteq J$이다. $\iota(p)\mathcal{O}_K \subseteq J$이고, 나오는 횟수를 비교하면 $J = \iota(p)\mathcal{O}_K$인 것은 정확히 모든 $e_i$가 $1$일 때, 곧 $p$가 분기하지 않을 때이다. 그러므로 $J$에 속하고 $\iota(p)\mathcal{O}_K$에 속하지 않는 $x$가 있는 것은 정확히 $p$가 분기할 때이다.

(ii) $(j, k)$ 성분이 $t_{j,k} = \operatorname{Tr}_K(w_j w_k)$인 행렬을 $S$라 하면 $S$의 성분은 정수이고 $\Delta_K = \det S$이다. 성분마다 $\mathbb{Z}_p$로 옮긴 행렬을 $\bar{S}$라 하면 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)에 의해 $\det \bar{S} = [\Delta_K]$이다. [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (4)에 의해 $p \mid \Delta_K$인 것은 정확히, 모두 $0$은 아닌 $[c_1], \dots, [c_n] \in \mathbb{Z}_p$가 있어 모든 $j$에서 $\sum_{k=1}^{n} [t_{j,k}][c_k] = 0$일 때이다. $x = \sum_{k=1}^{n} \iota(c_k)w_k$로 두면 (2)에 의해 $x \notin \iota(p)\mathcal{O}_K$인 것은 $[c_k]$가 모두 $0$은 아닌 것과 같고, 수체의 노름과 대각합의 (2)의 (ii)에 의해 $\operatorname{Tr}_K(x w_j) = \sum_{k=1}^{n} c_k t_{j,k}$이다. $y \in \mathcal{O}_K$는 $w_1, \dots, w_n$의 정수 계수 일차결합이므로 모든 $j$에서 $p \mid \operatorname{Tr}_K(x w_j)$인 것은 모든 $y \in \mathcal{O}_K$에서 $p \mid \operatorname{Tr}_K(xy)$인 것과 같다.

**(4)** (⇒) $p$가 분기한다고 하자. (3)의 (i)에 의해 $x \notin \iota(p)\mathcal{O}_K$이고 $x^m \in \iota(p)\mathcal{O}_K$인 $x \in \mathcal{O}_K$와 자연수 $m$이 있다. $y \in \mathcal{O}_K$이면 $(xy)^m = x^m y^m \in \iota(p)\mathcal{O}_K$이므로, $xy$의 류를 곱하는 사상 $B \to B$를 $m$번 합성하면 영사상이다. (1)에 의해 그 대각합은 $0$이고, (2)에 의해 $p \mid \operatorname{Tr}_K(xy)$이다. $y$는 아무 원소이므로 (3)의 (ii)에 의해 $p \mid \Delta_K$이다.

(⇐) $p \mid \Delta_K$인데 $p$가 분기하지 않는다고 하자. (3)의 (ii)의 $x$를 잡는다. 분기하지 않으므로 (3)의 (i)에 의해, 모든 $P_1, \dots, P_g$에 속하는 원소는 $\iota(p)\mathcal{O}_K$에 속한다. 따라서 $x \notin P_i$인 $i$가 있다. $E = \mathcal{O}_K/P_i$는 유한체이고 $E$에서 $p \cdot 1 = 0$이다. $x + P_i \ne 0$이므로 유한체의 곱셈의 대각합의 (4)의 (ii)에 의해, $xy + P_i$를 곱하는 사상 $E \to E$의 $\mathbb{Z}_p$ 위의 대각합이 $0$이 아닌 $y \in \mathcal{O}_K$가 있다. $P_1, \dots, P_g$는 서로 다른 극대 아이디얼이므로 어느 둘도 서로소이고([[comaximal-ideals|서로소인 아이디얼]]의 (7)), [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (4)에 의해 $z - 1 \in P_i$이고 $j \ne i$인 모든 $j$에서 $z \in P_j$인 $z \in \mathcal{O}_K$가 있다. $g = 1$이면 $z = 1$이면 된다. $u = xyz$로 두고, $u$의 류를 곱하는 사상을 $T : B \to B$라 하자.

$\iota(p)\mathcal{O}_K \subseteq P_i$이므로 $b + \iota(p)\mathcal{O}_K$를 $b + P_i$로 보내는 전사 환 준동형 $S' : B \to E$가 있고([[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (5)), $S'$은 $\mathbb{Z}_p$-선형사상이다. $u + P_i$를 곱하는 사상을 $T' : E \to E$라 하면 $S' \circ T = T' \circ S'$이므로, 부분공간과 몫공간의 대각합의 (1)에 의해
$$
\operatorname{tr} T = \operatorname{tr}(T|_{\operatorname{Ker} S'}) + \operatorname{tr} T'
$$
이다. $\operatorname{Ker} S'$의 원소는 $b \in P_i$의 류이다. $ub = xyzb$는 $b \in P_i$이므로 $P_i$에 속하고, $z \in P_j$이므로 $j \ne i$인 모든 $P_j$에 속한다. 따라서 $ub \in \iota(p)\mathcal{O}_K$이고 $T|_{\operatorname{Ker} S'}$은 영사상이다. 또 $z - 1 \in P_i$이므로 $u + P_i = xy + P_i$이고 $\operatorname{tr} T' \ne 0$이다. 그러므로 $\operatorname{tr} T \ne 0$이다. 그런데 (2)에 의해 $\operatorname{tr} T = [\operatorname{Tr}_K(x \cdot yz)]$이고, $x$의 성질에 의해 이것은 $0$이다. 모순이다.

**(5)** (i) 수체의 판별식의 (2)에 의해 $\Delta_K$는 $0$이 아닌 정수이므로 그것을 나누는 소수는 $|\Delta_K|$ 이하이고 유한 개이다. $n = 1$이면 $\Delta_K = 1$이다.

(ii) $D = \operatorname{disc}_K(1, \alpha, \dots, \alpha^{n-1})$이라 하고 $m$을 지표라 하면 [[discriminant-and-index|판별식과 지표]]의 (2)의 (i)에 의해 $D = m^2\Delta_K$이다. $p \nmid D$이므로 $p \nmid m$이고 $p \nmid \Delta_K$이다. (4)에 의해 $p$는 분기하지 않고, [[dedekind-factorization-theorem|최소다항식으로 소수를 분해하기]]의 (4)의 (i)에 의해 줄인 다항식의 모닉 기약 인수의 지수는 모두 $1$이다.

(iii) (3)의 (i)을 $M$에 쓰면 $x \notin \iota(p)\mathcal{O}_M$이고 $x^m \in \iota(p)\mathcal{O}_M$인 $x \in \mathcal{O}_M$과 자연수 $m$이 있다. $\mathcal{O}_M = \mathcal{O}_K \cap M$이므로(수체의 정수환의 (5)) $x \in \mathcal{O}_K$이고 $x^m \in \iota(p)\mathcal{O}_K$이다. $x = \iota(p)y$인 $y \in \mathcal{O}_K$가 있다면 $y = \iota\bigl(\frac{1}{p}\bigr)x \in M$이므로 $y \in \mathcal{O}_M$이 되어 모순이다. 따라서 $x \notin \iota(p)\mathcal{O}_K$이고, (3)의 (i)에 의해 $p$는 $K$에서 분기한다.

**(6)** 수체의 정수환에서 소수의 분해의 (7)에 의해 분기한다는 말이 같고, 수체의 판별식의 (6)에 의해 $\Delta_K = \Delta_d$이다.
:::

## 예시와 반례

:::example[세 삼차체에서 분기하는 소수]
[[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 판별식을 소인수분해하면 분기하는 소수가 바로 나옵니다. $X^3 - X - 1$의 근을 붙인 체는 $\Delta_K = -23$이므로 $23$만, $\sqrt[3]{2}$를 붙인 체는 $\Delta_K = -108 = -2^2 \cdot 3^3$이므로 $2$와 $3$만, $X^3 + X^2 - 2X - 1$의 근을 붙인 체는 $\Delta_K = 49$이므로 $7$만 분기합니다.
:::

:::example[대각합의 표로 보는 분기]
$K = \iota(\mathbb{Q})(i)$이고 정수 기저가 $1, i$이면 $\operatorname{Tr}_K$의 표는 $\begin{pmatrix} 2 & 0 \\ 0 & -2 \end{pmatrix}$이고 $\Delta_K = -4$입니다. 법 $2$로는 모든 성분이 $0$입니다. (3)의 (i)의 $x$로는 $1 + i$를 잡을 수 있습니다. $1 + i$는 $\iota(2)\mathcal{O}_K$에 속하지 않지만 $(1 + i)^2 = \iota(2)i$는 속합니다.
:::

:::counterexample[원시원의 판별식을 나누지만 분기하지 않는 소수]
(5)의 (ii)의 역은 성립하지 않습니다. $K = \iota(\mathbb{Q})(\sqrt{5})$에서 $\operatorname{disc}_K(1, \sqrt{5}) = 20$은 $2$로 나누어떨어지지만 $\Delta_K = 5$이므로 $2$는 분기하지 않습니다. $20 = 2^2 \cdot 5$의 $2^2$은 지표 $2$에서 온 것입니다. 분기를 판정하는 것은 정수환 전체의 판별식 $\Delta_K$입니다.
:::

:::counterexample[큰 체에서 분기하지만 작은 체에서는 분기하지 않는 소수]
(5)의 (iii)의 역도 성립하지 않습니다. $M = \iota(\mathbb{Q})$이면 분기하는 소수가 하나도 없지만, $M \subseteq \iota(\mathbb{Q})(i)$이고 $2$는 뒤의 체에서 분기합니다.
:::

## 확인 질문

:::check[$p$가 $K$에서 완전히 갈라지면 $p \nmid \Delta_K$인가? 역은 성립하는가?]
완전히 갈라지면 모든 $e_P$가 $1$이므로 분기하지 않고, (4)에 의해 $p \nmid \Delta_K$입니다. 역은 성립하지 않습니다. $K = \iota(\mathbb{Q})(i)$에서 $3 \nmid -4$이지만 $\iota(3)\mathcal{O}_K$는 소 아이디얼이어서 $3$은 완전히 갈라지지 않습니다.
:::

:::check[$K$가 차수 $n$인 수체이고 $\iota(p)\mathcal{O}_K = P^n$이면 $\operatorname{Tr}_K(x)$는 모든 $x \in P$에서 $p$의 배수인가?]
그렇습니다. $x \in P$이면 $x^n \in P^n = \iota(p)\mathcal{O}_K$이므로 $x$의 류를 곱하는 사상을 $n$번 합성하면 영사상입니다. (1)과 (2)에 의해 $p \mid \operatorname{Tr}_K(x)$입니다. 이 논법은 $x$가 $p$ 위의 모든 소 아이디얼에 속하기만 하면 됩니다.
:::
