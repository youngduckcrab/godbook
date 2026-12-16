---
title: 소 아이디얼 분해의 유일성
title_en: Uniqueness of Prime Ideal Factorization
aliases: [아이디얼의 소인수분해의 유일성, 아이디얼의 유일 인수분해, unique factorization of ideals, uniqueness of factorization into prime ideals]
kind: theorem
field: number-theory
msc: ["11R11", "11R04"]
level: undergrad
summary: 이차 수체의 정수환 𝒪_d 에서 {0} 이 아닌 아이디얼의 두 소 아이디얼 분해는 길이가 같고 항의 순서만 다르다. 그래서 소 아이디얼 P 가 분해에 나오는 횟수는 분해에 상관없이 정해지고, {0} 이 아닌 소 아이디얼 Q 가 I 를 품는 것은 정확히 Q 가 I 의 분해의 항일 때이다. 증명은 소 아이디얼이 곱을 품으면 한 인수를 품는다는 것과 아이디얼의 소거이다.
requires: [mathematical-induction, injective-surjective-bijective, composition-preserves-injectivity-and-surjectivity, finite-set, number-of-elements-is-unique, subset-of-finite-set, ideal, product-of-ideals, maximal-and-prime-ideals, product-of-finitely-many-ideals, ring-of-integers-of-quadratic-field, finite-quotient-of-quadratic-ring, ideal-norm-of-principal-ideal, ideals-of-quadratic-integer-ring-are-lattices, ideal-generated-by-two-elements-in-quadratic-ring, cancellation-and-divisibility-of-ideals, multiplicativity-of-ideal-norm, norm-of-an-ideal-in-quadratic-ring, conjugate-ideal, prime-ideals-of-quadratic-integer-ring, existence-of-prime-ideal-factorization]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "3.1절 Dedekind Domains, Theorem 3.1.11 과 그 증명의 둘째 문단, p.46–47; Example 3.1.13, p.47; 7.3절, Example 7.3.2, p.84; 20장 Exercises, 연습문제 16, p.203"
    checked: original
    note: "Theorem 3.1.11 은 0 이 아닌 아이디얼을 소 아이디얼의 곱으로 쓰는 표현이 순서를 빼고 하나뿐이라고 진술한다. 유일성의 증명은 p₁⋯p_n = q₁⋯q_m 에서 어떤 q_i 도 p₁ 에 들지 않으면 a_i ∈ q_i − p₁ 의 곱이 p₁ 에 들어 p₁ 이 소 아이디얼이라는 것과 어긋나므로 q_i ⊆ p₁ 인 i 가 있다고 하고, 'Thus qi = p1 for some i' 라 쓴 뒤 역 아이디얼을 곱해 지우고 되풀이한다. 이 항목의 (2)는 곱 안의 한 인수가 Q 에 든다는 것을 아이디얼의 유한 곱의 (9)로 얻고, q_i ⊆ p₁ 에서 q_i = p₁ 로 가는 단계를 0 이 아닌 소 아이디얼이 극대라는 것으로 적는다. 지우는 단계는 역 아이디얼 대신 소거와 나눔의 (1)의 (ii)이고, '되풀이한다'는 길이에 대한 귀납과 번호를 옮기는 전단사로 적었다. Example 3.1.13 은 d = −6 에서 6 = −√−6·√−6 = 2·3 의 두 곱 가운데 √−6 이 기약원이고 2, 3 의 단원배가 아니어서 원소의 분해는 하나뿐이 아니지만, Theorem 3.1.12 에 의해 주 아이디얼 (6) 은 소 아이디얼의 곱으로 하나뿐인 꼴을 갖는다고 적는다. 이 항목의 첫째 예시는 d = −5 에서 같은 현상을 아이디얼로 보인다. 연습문제 16 은 ℚ(√−6) 의 정수환에서 기약원으로 두 가지로 분해되는 원소 α 를 들고, 두 분해가 주 아이디얼 (α) 의 서로 다른 소 아이디얼 분해를 주지 않는다는 것을 확인하라고 한다. 첫째 예시는 d = −5 에서 같은 확인을 한 것이다. Example 7.3.2 는 ℚ(i) 에서 2O_K = (1 + i)² 이라고 적고, 확인 질문 '$d = -1$에서 $2\\mathcal{O}_{-1}$은 $((1 + i)\\mathcal{O}_{-1})^2$이기도 하고 $((1 + i)\\mathcal{O}_{-1})((1 - i)\\mathcal{O}_{-1})$이기도 하다. (1)과 어긋나는가?' 가 같은 아이디얼을 다룬다."
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, Motivation 절, alg-NT/dedekind.tex:31–43; Unique factorization works 절, Theorem [Prime factorization works] :318–326, 그 뒤 설명 :330–385; The factoring algorithm 절, Example [Factoring $6$ in the integers of $\\QQ(\\sqrt{-5})$] :404–417"
    checked: original
    note: "318–326행의 정리는 데데킨트 정역의 0 이 아닌 진아이디얼의 소 아이디얼 분해가 순서를 빼고 하나뿐이라 진술하고, 그 둘째 문단은 'a 가 b 를 나눈다'가 소 아이디얼마다 지수의 비교와 같다고 적는다. 330행은 증명을 적지 않겠다고 하고, 그 뒤 설명은 정수의 소인수분해의 유일성을 'p₁ = q_i 인 i 를 찾고 양변을 p₁ 로 나누어 귀납한다'로 요약하면서 아이디얼에서는 역 아이디얼이 있어야 나누는 단계가 된다고 적는다. 이 항목의 증명은 이차 수체에서 그 나누는 단계를 소거로 한다. 404–417행의 예는 ℤ[√−5] 에서 (6) = (2)·(3) = (1+√−5)(1−√−5) 이고, (2) = 𝔭², (3) = 𝔮₁𝔮₂, (1+√−5) = 𝔭𝔮₁, (1−√−5) = 𝔭𝔮₂ 라 적는다. 이 항목의 첫째 예시와 같은 분해이다. 31–43행도 같은 분해를 적고, 6 이 원소로는 하나뿐인 꼴로 인수분해되지 않지만 아이디얼로는 하나뿐인 꼴로 분해된다고 한다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 켤레 아이디얼과의 곱의 증명을 통독하고 출처 인용을 원문으로 확인했다"
updated: 2026-12-16
---

:::statement
$\iota$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, $\operatorname{Nm}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, 아이디얼과 진아이디얼은 [[ideal|아이디얼]]의 것, 소 아이디얼과 극대 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것, 아이디얼의 열의 곱은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 것이며, 소 아이디얼 분해는 [[existence-of-prime-ideal-factorization|소 아이디얼 분해의 존재]]의 것이다. 원소를 $n$개 갖는 집합과 유한집합 $A$의 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이고, 아이디얼은 모두 $\mathcal{O}_d$의 아이디얼이다.

1. (유일성) $I$가 $\{0\}$이 아닌 아이디얼이고 $P_1, \dots, P_r$과 $Q_1, \dots, Q_s$가 둘 다 $I$의 소 아이디얼 분해이면 $r = s$이고, 모든 $j \in \{1, \dots, r\}$에서 $Q_j = P_{\pi(j)}$인 [[injective-surjective-bijective|전단사]] $\pi : \{1, \dots, r\} \to \{1, \dots, r\}$가 있다.
2. (곱을 품는 소 아이디얼) $Q$가 $\{0\}$이 아닌 소 아이디얼이고, $r \ge 1$이며 $P_1, \dots, P_r$이 $\{0\}$이 아닌 소 아이디얼의 열이고 $P_1 \cdots P_r \subseteq Q$이면, 어떤 $k \in \{1, \dots, r\}$에서 $Q = P_k$이다.
3. (분해의 항) $I$가 $\{0\}$이 아닌 아이디얼이고 $P_1, \dots, P_r$이 $I$의 소 아이디얼 분해라 하자. $\{0\}$이 아닌 소 아이디얼 $Q$에 대하여, $I \subseteq Q$인 것은 정확히 어떤 $k \in \{1, \dots, r\}$에서 $Q = P_k$일 때이다.
4. (나오는 횟수) (1)의 두 분해와 아이디얼 $P$에 대하여 $\{j \in \{1, \dots, r\} : Q_j = P\}$와 $\{k \in \{1, \dots, r\} : P_k = P\}$는 원소의 개수가 같은 유한집합이다. 그래서 이 개수는 $I$와 $P$만으로 정해지며, 이것을 **$P$가 $I$의 분해에 나오는 횟수**라 한다.
:::

:::english
Notation is as in the entries on the ring of integers $\mathcal{O}_d$, ideals, maximal and prime ideals, finite products of ideals, prime ideal factorizations, and finite sets.

1. (Uniqueness) If $P_1, \dots, P_r$ and $Q_1, \dots, Q_s$ are prime ideal factorizations of a nonzero ideal $I$, then $r = s$ and there is a bijection $\pi$ of $\{1, \dots, r\}$ with $Q_j = P_{\pi(j)}$ for all $j$.
2. (A prime ideal containing a product) If $Q$ is a nonzero prime ideal, $r \ge 1$, $P_1, \dots, P_r$ are nonzero prime ideals and $P_1 \cdots P_r \subseteq Q$, then $Q = P_k$ for some $k$.
3. (Terms of a factorization) For a prime ideal factorization $P_1, \dots, P_r$ of a nonzero ideal $I$ and a nonzero prime ideal $Q$, $I \subseteq Q$ exactly when $Q = P_k$ for some $k$.
4. (Multiplicity) In (1), for every ideal $P$ the finite sets $\{j : Q_j = P\}$ and $\{k : P_k = P\}$ have the same number of elements; this number, determined by $I$ and $P$, is called **the number of times $P$ occurs in the factorization of $I$**.
:::

## 직관

정수의 소인수분해가 하나뿐인 까닭은 두 가지입니다. 소수가 곱을 나누면 인수 하나를 나누고(유클리드 보조정리), 같은 소수를 양쪽에서 지울 수 있습니다. 아이디얼에서는 "나눈다"가 "품는다"이므로 첫째는 "소 아이디얼이 곱을 품으면 인수 하나를 품는다"가 되고, $\{0\}$이 아닌 소 아이디얼은 극대 아이디얼이라 "품는다"가 곧 "같다"가 됩니다. 둘째는 [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]]의 소거입니다.

원소의 곱으로는 이것이 되지 않을 수 있습니다. $d = -5$에서 $6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})$의 두 곱은 같은 수를 다르게 쪼갠 것처럼 보이지만, 네 수가 생성하는 아이디얼을 소 아이디얼로 쪼개면 같은 소 아이디얼 넷이 다른 짝으로 묶인 것일 뿐입니다(아래 예시).

## 증명

:::idea
(2)는 소 아이디얼이 곱을 품으면 한 인수를 품는다는 것과 극대성이다. (1)은 첫째 분해의 길이에 대한 귀납이다. 둘째 분해의 항 가운데 $P_{r+1}$과 같은 것을 (2)로 찾아 맨 뒤로 옮기고, 양쪽에서 $P_{r+1}$을 소거한다.
:::

:::hint
$P_{r+1}$은 $I = Q_1 \cdots Q_s$를 품는다.
:::

:::proof
**쓰는 사실.** "유한 곱의 (n)"은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (n), "분해의 존재의 (n)"은 [[existence-of-prime-ideal-factorization|소 아이디얼 분해의 존재]]의 (n)이다. [[finite-quotient-of-quadratic-ring|유한 몫환]]의 (3)에 의해 $\{0\}$이 아닌 소 아이디얼은 극대 아이디얼이다.

**2의 증명.** $Q$는 소 아이디얼이고 $P_1 \cdots P_r \subseteq Q$이므로 유한 곱의 (9)에 의해 $P_k \subseteq Q$인 $k$가 있다. $P_k$는 극대 아이디얼이고 $Q$는 진아이디얼이므로 극대 아이디얼의 정의에 의해 $Q = P_k$이다.

**3의 증명.** $Q = P_k$이면 분해의 존재의 (2)의 (ii)에 의해 $I \subseteq P_k = Q$이다. 거꾸로 $I \subseteq Q$라 하자. $Q$는 진아이디얼이므로 $I \ne \mathcal{O}_d$이고, 분해의 존재의 (2)의 (iii)에 의해 $r \ge 1$이다. $P_1 \cdots P_r = I \subseteq Q$이므로 (2)에 의해 $Q = P_k$인 $k$가 있다.

**1의 증명.** $0$ 이상인 정수 $r$마다 다음 명제 $U_r$을 생각한다.

> $U_r$: $\{0\}$이 아닌 아이디얼 $I$와 $I$의 소 아이디얼 분해 $P_1, \dots, P_r$(길이 $r$), 그리고 $I$의 아무 소 아이디얼 분해 $Q_1, \dots, Q_s$에 대하여, $s = r$이고 모든 $j$에서 $Q_j = P_{\pi(j)}$인 전단사 $\pi : \{1, \dots, r\} \to \{1, \dots, r\}$가 있다.

[[mathematical-induction|수학적 귀납법]]의 시작점이 $0$인 꼴로 모든 $r \ge 0$에서 $U_r$을 보인다.

기초 단계. $r = 0$이면 분해의 존재의 (2)의 (iii)에 의해 $I = \mathcal{O}_d$이고, 같은 (iii)을 둘째 분해에 쓰면 $s = 0$이다. $\{1, \dots, 0\}$은 공집합이고 공집합에서 공집합으로의 함수(빈 함수)는 전단사이며, 조건 "모든 $j$에서 $Q_j = P_{\pi(j)}$"는 $j$가 없으므로 성립한다.

귀납 단계. $U_r$을 가정하고, $I$의 분해 $P_1, \dots, P_{r+1}$과 $Q_1, \dots, Q_s$를 보자. $r + 1 \ge 1$이므로 분해의 존재의 (2)의 (iii)에 의해 $I \ne \mathcal{O}_d$이고, 같은 (iii)에 의해 $s \ge 1$이다. 분해의 존재의 (2)의 (ii)에 의해 $Q_1 \cdots Q_s = I \subseteq P_{r+1}$이므로 (2)에 의해 $Q_t = P_{r+1}$인 $t \in \{1, \dots, s\}$가 있다.

$\tau : \{1, \dots, s\} \to \{1, \dots, s\}$를 $\tau(t) = s$, $\tau(s) = t$, 나머지 $i$에서 $\tau(i) = i$로 정한다($t = s$이면 $\tau$는 항등함수이다). $\tau \circ \tau$가 항등함수이므로 $\tau$는 전단사이다. $Q'_i = Q_{\tau(i)}$로 두면 유한 곱의 (5)에 의해 $Q'_1 \cdots Q'_s = Q_1 \cdots Q_s = I$이고, $Q'_s = Q_t = P_{r+1}$이다. 유한 곱의 (2)에 의해
$$
\begin{aligned}
(P_1 \cdots P_r)\,P_{r+1} &= I \\
&= (Q'_1 \cdots Q'_{s-1})\,P_{r+1}
\end{aligned}
$$
이고, [[product-of-ideals|아이디얼의 곱]]의 (4)의 (i)로 두 곱의 순서를 바꾼 뒤 $P_{r+1} \ne \{0\}$이므로 [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]]의 (1)의 (ii)에 의해
$$
P_1 \cdots P_r = Q'_1 \cdots Q'_{s-1}
$$
이다. 이 아이디얼을 $I'$이라 하면 [[multiplicativity-of-ideal-norm|아이디얼 노름의 곱셈성]]의 (3)에 의해 $I' \ne \{0\}$이고, $P_1, \dots, P_r$과 $Q'_1, \dots, Q'_{s-1}$은 $I'$의 소 아이디얼 분해이다. 귀납 가정 $U_r$에 의해 $s - 1 = r$이고, 모든 $i \in \{1, \dots, r\}$에서 $Q'_i = P_{\rho(i)}$인 전단사 $\rho : \{1, \dots, r\} \to \{1, \dots, r\}$가 있다.

따라서 $s = r + 1$이다. $\rho' : \{1, \dots, r+1\} \to \{1, \dots, r+1\}$을 $i \le r$이면 $\rho'(i) = \rho(i)$, $\rho'(r+1) = r + 1$로 정하면 $\rho'$은 전단사이고, $Q'_{r+1} = P_{r+1}$이므로 모든 $i$에서 $Q'_i = P_{\rho'(i)}$이다. $\pi = \rho' \circ \tau$로 두면 [[composition-preserves-injectivity-and-surjectivity|합성과 단사·전사]]의 (3)에 의해 $\pi$는 전단사이고, 모든 $j$에서 $\tau(\tau(j)) = j$이므로
$$
Q_j = Q'_{\tau(j)} = P_{\rho'(\tau(j))} = P_{\pi(j)}
$$
이다. 이것으로 $U_{r+1}$이 성립한다.

**4의 증명.** $X = \{j \in \{1, \dots, r\} : Q_j = P\}$, $Y = \{k \in \{1, \dots, r\} : P_k = P\}$라 하자. $\{1, \dots, r\}$은 원소를 $r$개 가지므로([[finite-set|유한집합]]의 (F2)) [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $X$와 $Y$는 유한집합이다. $j \in X$이면 $P_{\pi(j)} = Q_j = P$이므로 $\pi(j) \in Y$이고, 따라서 $X$의 각 $j$에 $\pi(j)$를 대응시키는 함수 $g : X \to Y$가 있다. $g$는 $\pi$처럼 단사이다. $k \in Y$이면 $\pi$가 전사이므로 $\pi(j) = k$인 $j$가 있고, $Q_j = P_k = P$이므로 $j \in X$이고 $g(j) = k$이다. 따라서 $g$는 전단사이고, $X$가 원소를 $|X|$개 가지므로 유한집합의 (F4)에 의해 $Y$도 원소를 $|X|$개 가지며, [[number-of-elements-is-unique|원소의 개수의 유일성]]의 (1)에 의해 $|Y| = |X|$이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −5 에서 6 의 두 곱]
$d = -5$에서 $P$를 아이디얼 $(2, 1 + \sqrt{-5})$, $Q$를 아이디얼 $(3, 1 + \sqrt{-5})$라 합시다. 표준 기저는 $(2, 1, 1)$, $(3, 1, 1)$이고 노름은 $2$, $3$이므로 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 (6)에 의해 둘 다 소 아이디얼입니다. [[conjugate-ideal|켤레 아이디얼]]의 (4)로 구하면 $\sigma_{-5}(P) = P$이므로, 소 아이디얼 항목의 (5)의 (i)에 의해 $2\mathcal{O}_{-5} = P^2$, $3\mathcal{O}_{-5} = Q\,\sigma_{-5}(Q)$이고, $6\mathcal{O}_{-5} = (2\mathcal{O}_{-5})(3\mathcal{O}_{-5})$에서 열 $P, P, Q, \sigma_{-5}(Q)$가 $6\mathcal{O}_{-5}$의 소 아이디얼 분해입니다.

한편 $1 + \sqrt{-5}$는 $P$와 $Q$에 모두 들므로 $2(1 + \sqrt{-5})$와 $(1 + \sqrt{-5}) \cdot 3$은 [[product-of-ideals|아이디얼의 곱]] $PQ$에 들고, 그 차 $1 + \sqrt{-5}$도 $PQ$에 듭니다. [[ideal|아이디얼]]의 (6)의 (ii)에 의해 $(1 + \sqrt{-5})\mathcal{O}_{-5} \subseteq PQ$이고, 두 아이디얼의 노름은 [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1)과 [[multiplicativity-of-ideal-norm|아이디얼 노름의 곱셈성]]의 (1)에 의해 둘 다 $6$이므로 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (4)에 의해 $(1 + \sqrt{-5})\mathcal{O}_{-5} = PQ$입니다. 같은 길로, $1 - \sqrt{-5} = 2 - (1 + \sqrt{-5})$는 $P$에 들고 켤레 아이디얼의 (2)에 의해 아이디얼 $(3, 1 - \sqrt{-5})$인 $\sigma_{-5}(Q)$에도 들므로 $(1 - \sqrt{-5})\mathcal{O}_{-5} = P\,\sigma_{-5}(Q)$입니다.

그래서 $6 = (1 + \sqrt{-5})(1 - \sqrt{-5})$에서 오는 분해는 열 $P, Q, P, \sigma_{-5}(Q)$이고, 이것은 $P, P, Q, \sigma_{-5}(Q)$의 둘째 항과 셋째 항을 바꾼 것입니다. (4)대로 $P$는 두 번, $Q$와 $\sigma_{-5}(Q)$는 한 번씩 나옵니다.
:::

:::counterexample[항에 영 아이디얼을 허락한 곱]
소 아이디얼 분해의 항을 $\{0\}$이 아닌 것으로 한정하지 않으면 (1)은 성립하지 않습니다. [[finite-quotient-of-quadratic-ring|유한 몫환]]의 (4)에 의해 $\{0\}$은 소 아이디얼이고, [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (6)의 (iii)에 의해 $\{0\}$이 항으로 든 곱은 $\{0\}$입니다. 그래서 $d = -5$에서 위의 $P$와 $Q$로 두 열 $\{0\}, P$와 $\{0\}, Q$는 둘 다 곱이 $\{0\}$인 소 아이디얼의 열이지만, $P$와 $Q$는 노름이 $2$와 $3$으로 달라 서로 다르므로 순서를 바꾸어 같게 할 수 없습니다.
:::

## 확인 질문

:::check[$d = -1$에서 $2\mathcal{O}_{-1}$은 $((1 + i)\mathcal{O}_{-1})^2$이기도 하고 $((1 + i)\mathcal{O}_{-1})((1 - i)\mathcal{O}_{-1})$이기도 하다. (1)과 어긋나는가?]
어긋나지 않습니다. $1 - i = (-i)(1 + i)$이고 $1 + i = i(1 - i)$이므로 [[ideal|아이디얼]]의 (6)의 (ii)에 의해 두 주 아이디얼은 서로를 품고, $(1 - i)\mathcal{O}_{-1} = (1 + i)\mathcal{O}_{-1}$입니다. 두 곱은 같은 소 아이디얼을 두 번 곱한 것입니다.
:::

:::check[(2)에서 $P_k$가 $\{0\}$이 아니라는 가정은 어디에 쓰였는가?]
$P_k \subseteq Q$에서 $Q = P_k$로 가는 곳입니다. $\{0\}$이 아닌 소 아이디얼이라야 극대 아이디얼이고, $\{0\}$은 모든 아이디얼에 포함되므로 $P_k = \{0\}$이면 $Q$는 아무 소 아이디얼이어도 됩니다.
:::
