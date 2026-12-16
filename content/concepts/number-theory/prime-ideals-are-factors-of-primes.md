---
title: 소 아이디얼은 소수의 분해에서 나온다
title_en: Every Prime Ideal Occurs in the Factorization of a Rational Prime
aliases: [소 아이디얼의 목록, 소수 위의 소 아이디얼, prime ideals lying over p, list of prime ideals of a quadratic ring of integers]
kind: theorem
field: number-theory
msc: ["11R11", "11R04"]
level: undergrad
summary: 이차 수체의 정수환 𝒪_d 의 영이 아닌 소 아이디얼 Q 는 그 아래의 소수 p 가 생성하는 주 아이디얼 ι(p)𝒪_d 의 소 아이디얼 분해에 반드시 나온다. 그래서 p 아래에 놓인 소 아이디얼은 p 가 갈라지면 둘, 분기하거나 관성이면 하나이고, 영이 아닌 소 아이디얼은 모두 법 p 근 r 로 만든 아이디얼 (p, η_r) 이거나 관성인 소수 p 의 ι(p)𝒪_d 이다.
requires: [prime-number, ideal, product-of-ideals, maximal-and-prime-ideals, product-of-finitely-many-ideals, ring-of-integers-of-quadratic-field, norm-of-an-ideal-in-quadratic-ring, conjugate-ideal, ideal-generated-by-two-elements-in-quadratic-ring, prime-ideals-of-quadratic-integer-ring, existence-of-prime-ideal-factorization, unique-prime-ideal-factorization, splitting-of-primes]
proof: full
sources:
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, Dedekind domains 절, Theorem [Important: prime ideals divide rational primes] alg-NT/dedekind.tex:234–240, 그 뒤 문단 :241–244, 증명 :251–275"
    checked: original
    note: "234–240행의 정리는 정수환의 영이 아닌 소 아이디얼 𝔭 가 유리 소수 p 를 품고 극대라고 진술한다. 이 항목은 그 p 를 이차 수체의 정수환의 소 아이디얼의 (1)의 'P 아래의 소수'로 두고, 𝔭 가 (p) 의 소 아이디얼 분해의 항이라는 것까지 진술한다. 출처의 증명(251–275행)은 𝔭 의 0 이 아닌 원소의 노름이 𝔭 에 든다는 것으로 정수를 얻어 그 가운데 가장 작은 양의 정수가 소수임을 보이고, 극대성은 O_K/𝔭 가 유한한 정역이라는 것으로 보인다. 이 항목의 증명은 이차 수체의 정수환의 소 아이디얼의 (2)로 ι(p)𝒪_d ⊆ Q 를 얻고 소 아이디얼 분해의 유일성의 (3)(분해를 품는 소 아이디얼은 그 항이다)을 쓴다. 241–244행은 정리의 예로 ℤ[i] 의 (2 + i) 에서 p = 5 라고 적는다. 예시 'd = −1 에서 노름이 10 이하인 소 아이디얼'의 5 위의 두 소 아이디얼 가운데 아이디얼 (5, i − 3) 은 2 + i = (i − 3) + 5 를 품고 노름이 5 이므로 (2 + i) 와 같은 아이디얼이고, 확인 질문 '$d = -1$에서 아이디얼 $(5, i - 3)$과 아이디얼 $(5, i + 2)$는 같은가?'의 아이디얼도 같은 것이다."
  - ref: stein-algebraic-number-theory
    loc: "7.3절 More About Computing Class Groups, 첫 문단, Lemma 7.3.1 과 그 증명, 뒤의 계산 순서 1, p.84"
    checked: original
    note: "7.3절 첫 문단은 O_K 의 소 아이디얼 𝔭 에 대하여 𝔭 ∩ ℤ = pℤ 이면 𝔭 가 p 위에 놓인다고 하고, 'p lies over p ∈ ℤ if and only if p is one of the prime factors in the factorization of the ideal pO_K' 라고 적는다. 이 항목의 (1)과 (2)가 이차 수체에서 이 말을 증명한 것이다. Lemma 7.3.1 의 증명은 𝔭ᵢ ∩ ℤ = pℤ 이면 p | Norm(𝔭ᵢ) 라서 p ≤ B_K 라고 쓰고, 그 뒤의 계산 순서 1은 B_K 이하의 소수 p 의 분해에 나오는 소 아이디얼을 모두 늘어놓으라고 한다. 이 항목의 (3)의 p ≤ [𝒪_d : Q] 와 (4)의 목록이 이차 수체에서 그 두 단계에 쓰인다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 분해 정리의 증명 단계와 p = 2 경계를 다시 따지고 출처 오류 지적을 원문으로 확인했다"
updated: 2026-12-16
---

:::statement
$\iota$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, 아이디얼과 주 아이디얼은 [[ideal|아이디얼]]의 것, 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 뜻이다. 아이디얼의 노름 $[\mathcal{O}_d : I]$는 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 것, 켤레 아이디얼 $\sigma_d(I)$는 [[conjugate-ideal|켤레 아이디얼]]의 것, 아이디얼 $(\alpha, \beta)$는 [[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]의 것이다. "$Q$ 아래의 소수"는 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 것, 소 아이디얼 분해는 [[existence-of-prime-ideal-factorization|소 아이디얼 분해의 존재]]의 것이며, $t_d$, $\eta_r$, 법 $p$ 근, "갈라진다, 분기한다, 관성이다"는 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이고, 아이디얼은 모두 $\mathcal{O}_d$의 아이디얼이다.

1. (분해의 항) $Q$가 $\{0\}$이 아닌 소 아이디얼이고 $p$가 $Q$ 아래의 소수이면 $\iota(p)\mathcal{O}_d \subseteq Q$이고, $Q$는 $\iota(p)\mathcal{O}_d$의 모든 소 아이디얼 분해의 어떤 항이다. 특히
   - (i) $p$가 갈라지고 $\iota(p)\mathcal{O}_d = P\,\sigma_d(P)$이면 $Q = P$이거나 $Q = \sigma_d(P)$이다.
   - (ii) $p$가 분기하고 $\iota(p)\mathcal{O}_d = P^2$이면 $Q = P$이다.
   - (iii) $p$가 관성이면 $Q = \iota(p)\mathcal{O}_d$이다.
2. (한 소수 아래의 소 아이디얼) $p$가 소수이고 $Q$가 $\{0\}$이 아닌 소 아이디얼이면, $p$가 $Q$ 아래의 소수인 것은 정확히 $\iota(p) \in Q$일 때이고, 정확히 $\iota(p)\mathcal{O}_d \subseteq Q$일 때이다. $p$가 그 아래의 소수인 $\{0\}$이 아닌 소 아이디얼 전체의 집합은, $p$가 갈라지면 원소가 둘인 $\{P, \sigma_d(P)\}$이고($P$는 갈라짐의 정의의 것), $p$가 분기하면 원소가 하나인 $\{P\}$이며($P$는 분기의 정의의 것), $p$가 관성이면 원소가 하나인 $\{\iota(p)\mathcal{O}_d\}$이다.
3. (노름) $Q$가 $\{0\}$이 아닌 소 아이디얼이고 $p$가 $Q$ 아래의 소수라 하자.
   - (i) $[\mathcal{O}_d : Q] = p$인 것은 정확히 $p$가 관성이 아닐 때이고, 그때 $Q$는 어떤 법 $p$ 근 $r$에 대하여 아이디얼 $(p, \eta_r)$이다.
   - (ii) $[\mathcal{O}_d : Q] = p^2$인 것은 정확히 $p$가 관성일 때이고, 그때 $Q = \iota(p)\mathcal{O}_d$이다.
   - (iii) 어느 경우에나 $p \le [\mathcal{O}_d : Q]$이다.
4. (모든 소 아이디얼의 목록) $\mathcal{O}_d$의 아이디얼 $Q$가 $\{0\}$이 아닌 소 아이디얼인 것은 정확히 다음 둘 가운데 하나가 성립할 때이다.
   - (i) 소수 $p$와 법 $p$ 근 $r$이 있어 $Q$가 아이디얼 $(p, \eta_r)$이다.
   - (ii) 관성인 소수 $p$가 있어 $Q = \iota(p)\mathcal{O}_d$이다.
:::

:::english
Let $d \ne 1$ be squarefree.

1. If $Q$ is a nonzero prime ideal and $p$ is the prime below it, then $\iota(p)\mathcal{O}_d \subseteq Q$ and $Q$ is a term of every prime ideal factorization of $\iota(p)\mathcal{O}_d$: it is $P$ or $\sigma_d(P)$ if $p$ splits, $P$ if $p$ ramifies, and $\iota(p)\mathcal{O}_d$ if $p$ is inert.
2. $p$ is the prime below $Q$ exactly when $\iota(p) \in Q$. The nonzero prime ideals lying over $p$ are $P, \sigma_d(P)$ (two of them) if $p$ splits, $P$ if $p$ ramifies, and $\iota(p)\mathcal{O}_d$ if $p$ is inert.
3. $[\mathcal{O}_d : Q] = p$ exactly when $p$ is not inert, and then $Q = (p, \eta_r)$ for a root $r$ modulo $p$; $[\mathcal{O}_d : Q] = p^2$ exactly when $p$ is inert, and then $Q = \iota(p)\mathcal{O}_d$. Always $p \le [\mathcal{O}_d : Q]$.
4. The nonzero prime ideals of $\mathcal{O}_d$ are exactly the ideals $(p, \eta_r)$ with $p$ prime and $r$ a root modulo $p$, and the ideals $\iota(p)\mathcal{O}_d$ with $p$ inert.
:::

## 직관

정수의 소수를 $\mathcal{O}_d$로 가져가 쪼개면 몇 개의 소 아이디얼이 나옵니다. 이 항목은 거꾸로 $\mathcal{O}_d$의 소 아이디얼이 모두 그렇게 나온 것이라는 말입니다. $Q$는 그 아래의 소수 $p$를 품으므로 $\iota(p)\mathcal{O}_d$의 분해의 곱을 품고, $\{0\}$이 아닌 소 아이디얼이 $\{0\}$이 아닌 소 아이디얼의 곱을 품으면 그 인수 하나와 같습니다.

그래서 소 아이디얼을 모두 찾으려면 소수마다 [[splitting-of-primes|소수의 분해]]를 보면 됩니다. 노름이 어떤 수 $B$ 이하인 소 아이디얼은 (3)의 (iii)에 의해 $B$ 이하의 소수 위에만 있습니다.

## 증명

:::idea
(1)은 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 (2)로 $\iota(p)\mathcal{O}_d \subseteq Q$를 얻고 [[unique-prime-ideal-factorization|소 아이디얼 분해의 유일성]]의 (3)을 쓴다. (2)–(4)는 (1)을 소수의 분해의 세 경우에 맞춘 것이다.
:::

:::proof
**쓰는 사실.** "분해의 (n)"은 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 (n), "소 아이디얼의 (n)"은 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 (n), "유일성의 (n)"은 [[unique-prime-ideal-factorization|소 아이디얼 분해의 유일성]]의 (n)이다. 길이 $1$, $2$인 아이디얼의 열의 곱이 차례로 그 항, 두 항의 곱이라는 것은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (1)이다.

**1의 증명.** 소 아이디얼의 (2)에 의해 $\iota(p)\mathcal{O}_d \subseteq Q$이다. $\iota(p)\mathcal{O}_d \ne \{0\}$이므로 $P_1, \dots, P_s$가 그 소 아이디얼 분해이면 유일성의 (3)에 의해 $Q$는 어떤 $P_k$와 같다. (i) 갈라지면 $P, \sigma_d(P)$가 분해이므로(분해의 (5)의 (i)) $Q$는 $P$이거나 $\sigma_d(P)$이다. (ii) 분기하면 $P, P$가 분해이므로 $Q = P$이다. (iii) 관성이면 $\iota(p)\mathcal{O}_d$ 하나로 된 열이 분해이므로 $Q = \iota(p)\mathcal{O}_d$이다.

**2의 증명.** 소 아이디얼의 (1)에 의해 $Q$ 아래의 소수 $q$는 $\iota(q) \in Q$이고, 정수 $m$에 대하여 $\iota(m) \in Q$인 것은 정확히 $q \mid m$일 때이다. 따라서 $\iota(p) \in Q$이면 $q \mid p$이고 $q \ge 2$이므로 $q = p$이다. 거꾸로 $p = q$이면 $\iota(p) \in Q$이다. $\iota(p) \in Q$인 것과 $\iota(p)\mathcal{O}_d \subseteq Q$인 것이 같다는 것은 [[ideal|아이디얼]]의 (6)의 (ii)와 $1 \in \mathcal{O}_d$이다.

집합에 대하여: 갈라지면 $P$와 $\sigma_d(P)$는 $\{0\}$이 아닌 소 아이디얼이고([[conjugate-ideal|켤레 아이디얼]]의 (1), (5)), [[product-of-ideals|아이디얼의 곱]]의 (1)에 의해 두 아이디얼의 곱은 두 인수에 포함되므로 $\iota(p)\mathcal{O}_d = P\,\sigma_d(P)$는 $P$에도 $\sigma_d(P)$에도 포함된다. 앞 단락에 의해 $p$는 둘 모두의 아래의 소수이다. 거꾸로 $p$가 $Q$ 아래의 소수이면 (1)의 (i)에 의해 $Q$는 둘 가운데 하나이다. $P \ne \sigma_d(P)$이므로 원소는 둘이다. 분기하면 $P^2 \subseteq P$이므로 같은 논법으로 집합은 $\{P\}$이고, 관성이면 $\iota(p)\mathcal{O}_d$는 소 아이디얼이고 $\iota(p)\mathcal{O}_d \subseteq \iota(p)\mathcal{O}_d$이므로 집합은 $\{\iota(p)\mathcal{O}_d\}$이다.

**3의 증명.** $p$가 갈라지거나 분기하면 분해의 (5)의 (i), (ii)에 의해 법 $p$ 근 $r$이 있고 $P$는 아이디얼 $(p, \eta_r)$이거나 아이디얼 $(p, \eta_{t_d - r})$이다. 분해의 (3)의 (ii)에 의해 둘째 것은 첫째 것의 켤레 아이디얼이고, 분해의 (2)에 의해 $t_d - r$도 법 $p$ 근이다. (1)에 의해 $Q$는 $P$이거나 $\sigma_d(P)$이므로, 어느 경우에나 $Q$는 어떤 법 $p$ 근 $r'$에 대하여 아이디얼 $(p, \eta_{r'})$이고, 분해의 (3)에 의해 $[\mathcal{O}_d : Q] = p$이다. $p$가 관성이면 (1)의 (iii)에 의해 $Q = \iota(p)\mathcal{O}_d$이고 분해의 (4)의 (iii)에 의해 $[\mathcal{O}_d : Q] = p^2$이다. 분해의 (5)에 의해 $p$는 관성이거나 관성이 아니고 $p \ne p^2$이므로, (i)과 (ii)의 "정확히"가 따른다. $p \le p^2$이므로 (iii)이 성립한다.

**4의 증명.** $Q$가 $\{0\}$이 아닌 소 아이디얼이면 소 아이디얼의 (1)에 의해 그 아래의 소수 $p$가 있고, (3)의 (i)이나 (ii)에 의해 (i)이나 (ii)가 성립한다. 거꾸로 (i)이면 분해의 (3)에 의해 $Q$는 $\{0\}$이 아닌 소 아이디얼이고, (ii)이면 관성의 정의에 의해 $Q$는 소 아이디얼이며 $\iota(p) \in Q$이므로 $Q \ne \{0\}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −1 에서 노름이 10 이하인 소 아이디얼]
$d = -1$이면 $-1 \equiv 3 \pmod 4$이고 $\operatorname{Nm}_{-1}(\eta_r) = r^2 + 1$입니다. (3)의 (iii)에 의해 노름이 $10$ 이하인 소 아이디얼은 $2$, $3$, $5$, $7$ 위에만 있습니다. $2$는 분기하고 그 위의 소 아이디얼은 아이디얼 $(2, i - 1)$ 하나입니다. $3$과 $7$은 $r^2 + 1$이 $3$, $7$의 배수가 되는 $r$이 없으므로 관성이고, 그 위의 소 아이디얼 $3\mathcal{O}_{-1}$과 $7\mathcal{O}_{-1}$의 노름은 $9$와 $49$입니다. $5$는 $r = 2, 3$이 법 $5$ 근이라 갈라지고, 그 위의 소 아이디얼은 아이디얼 $(5, i - 2)$와 아이디얼 $(5, i - 3)$ 둘입니다. 따라서 노름이 $10$ 이하인 소 아이디얼은 아이디얼 $(2, i - 1)$, $(5, i - 2)$, $(5, i - 3)$과 $3\mathcal{O}_{-1}$의 넷입니다.
:::

:::counterexample[영 아이디얼도 소 아이디얼이다]
(1)–(4)는 $\{0\}$이 아닌 소 아이디얼에 대한 말입니다. $\mathcal{O}_d$는 정역이므로 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 뜻에서 $\{0\}$도 소 아이디얼이지만, $\{0\}$에 드는 정수는 $0$뿐이라 아래의 소수가 없고 (4)의 목록에도 없습니다.
:::

## 확인 질문

:::check[노름이 $4$인 소 아이디얼이 있다면 어떤 아이디얼인가?]
(3)에 의해 노름은 그 아래의 소수 $p$나 $p^2$이고, $4$는 소수가 아니므로 $4 = p^2$, 곧 $p = 2$이고 $2$는 관성입니다. 따라서 그 소 아이디얼은 $\iota(2)\mathcal{O}_d$이고, 소수의 분해의 (5)와 (6)에 의해 이런 것이 있는 것은 정확히 $d \equiv 5 \pmod 8$일 때입니다.
:::

:::check[$d = -1$에서 아이디얼 $(5, i - 3)$과 아이디얼 $(5, i + 2)$는 같은가?]
같습니다. $i + 2 = \eta_{-2}$이고 $(-2)^2 + 1 = 5$이므로 $-2$는 법 $5$ 근이며, $-2 \equiv 3 \pmod 5$이므로 소수의 분해의 (3)의 (i)에 의해 두 아이디얼은 같습니다. 그래서 (2)의 집합의 원소는 여전히 둘입니다.
:::
