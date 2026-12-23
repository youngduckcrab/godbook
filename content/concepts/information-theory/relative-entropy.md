---
title: 상대 엔트로피와 깁스 부등식
title_en: Relative Entropy and Gibbs' Inequality
aliases: [상대 엔트로피, 쿨백–라이블러 발산, 깁스 부등식, 정보 부등식, 교차 엔트로피 부등식, relative entropy, Kullback–Leibler divergence, information divergence, Gibbs inequality]
kind: theorem
field: information-theory
msc: ["94A17", "26D15"]
level: undergrad
summary: 같은 유한집합 위의 두 분포 p, q 에서 q 의 값이 0 인 점마다 p 의 값도 0 일 때 상대 엔트로피를 정의한다. 이 값이 0 이상이고 두 분포가 같을 때만 0 이라는 깁스 부등식을, q 의 합이 1 이하인 꼴까지 함께 증명한다. 균등 분포와 비교한 값, 점을 더하거나 옮길 때의 불변, 곱 분포에서의 합 공식을 다룬다.
requires: [set, subset, cartesian-product, function, function-composition, injective-surjective-bijective, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, natural-logarithm, laws-of-logarithm, sum-over-a-finite-set, uniform-distribution, x-log-x-function, entropy-of-a-finite-distribution, bounds-of-entropy]
proof: full
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "2절의 (2.5), (2.6) (p.18); 3절의 (3.14), (3.15), Exercise 3.2, (3.17) (p.33), Proposition 3.3, Exercise 3.4 의 1 (p.34); 5절의 (5.12) (p.43)"
    checked: original
    note: "출처는 p ≪ q 일 때의 합 (3.14)로 S(p, q)를 정하고, 그렇지 않으면 값을 ∞ 로 둔다(3.15). 이 항목은 ∞ 를 값으로 쓰지 않고, p 가 q 로 지배될 때만 정의한다. (2)는 Proposition 3.3 (Gibbs inequality)이고, 출처는 그 증명을 Exercise 3.4 의 1 에서 f(x) = −log x 에 옌센 부등식을 쓰라고 남긴다. 이 항목은 옌센 대신 nlog 의 두 수의 비교를 써서 q 의 합이 1 이하인 (1)을 먼저 보인다. (3)은 (3.17)이고, 정의와 이 식은 2절의 (2.5)와 (2.6)에도 있다. 반례 '차례를 바꾸면 값이 달라지거나 정해지지 않는 경우'의 둘째 부분은 출처의 Exercise 3.2 와 같은 발상이다(원소 둘인 집합에서 q 가 한 점에 몰린 경우). 첫째 부분의 D(q ‖ p)는 두 점 위의 분포를 공정한 동전과 견준 (5.12)의 x = 3/4 에서의 값이다."
  - ref: witten-mini-introduction-to-information-theory
    loc: "2.3절 Relative Entropy, 식 (2.17)–(2.21) (p.6)"
    checked: original
    note: "출처는 확률이 q 라고 믿고 관찰을 N 번 했을 때 실제 빈도가 p 로 나올 확률의 어림에서 상대 엔트로피(2.20)를 이끌어 낸다. 직관의 둘째 문단은 이 해석을 따른다. 출처도 이 양이 두 분포에 대하여 대칭이 아니라고 적는다. 밑은 2 이다."
  - ref: infotheo-rocq-formalization
    loc: "probability/divergence.v:43 (div_diff_ub), 65 (log_id_diff), 88 (div), 103 (div_ge0), 128 (div0P); information_theory/entropy_convex.v:64 (entropy_log_div)"
    checked: original
    note: "출처의 증명은 점마다 a log(b/a) ≤ (b − a) log e 를 더하는 것으로, 이 항목의 (1)의 증명과 같은 길이다. 출처의 가정 P_dom_by_Q(101행)가 이 항목의 지배 조건이다. entropy_convex.v 의 64행이 (3)이다."
  - ref: mathlib4-information-theory
    loc: "KullbackLeibler/Basic.lean:55 (klDiv), 146 (integral_llr_add_sub_measure_univ_nonneg), 371 (klDiv_eq_zero_iff)"
    checked: original
    note: "출처는 두 유한 측도의 발산을 지배되지 않을 때 ∞ 인 값으로 정하고, 합이 1 이 아닌 측도에서는 두 측도의 전체 크기의 차를 더해 0 이상이 되게 한다. 그 식이 0 이상이라는 보조정리를 출처의 머리 주석은 깁스 부등식의 한 꼴이라 부른다. (1)의 증명에서 q 의 합에서 1 을 뺀 항이 남는 것과 같은 모양이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{PM}(A)$, $\operatorname{supp} p$, 엔트로피 $\operatorname{H}(p)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이며, 균등 분포는 [[uniform-distribution|균등 분포]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]]이다. $A$와 $B$는 공집합이 아닌 유한집합이다.

**지배된다.** $u, v : A \to \mathbb{R}$가 값이 모두 $0$ 이상인 함수라 하자. $v(a) = 0$인 모든 $a \in A$에서 $u(a) = 0$일 때 $u$가 $v$로 **지배된다**(dominated)고 한다. $p, q \in \operatorname{PM}(A)$이면 $p$가 $q$로 지배되는 것은 정확히 $\operatorname{supp} p \subseteq \operatorname{supp} q$일 때이다.

**상대 엔트로피.** $p, q \in \operatorname{PM}(A)$이고 $p$가 $q$로 지배된다고 하자. $a \in \operatorname{supp} p$이면 $q(a) > 0$이므로 실수
$$
\operatorname{D}(p \,\|\, q) = \sum_{a \in \operatorname{supp} p} p(a) \ln \frac{p(a)}{q(a)}
$$
가 정해진다. 이것을 $q$에 대한 $p$의 **상대 엔트로피**(relative entropy)라 한다. $p$가 $q$로 지배되지 않으면 $\operatorname{D}(p \,\|\, q)$를 정하지 않는다.

다음이 성립한다.

1. (깁스 부등식: 합이 $1$ 이하인 $q$) $p \in \operatorname{PM}(A)$이고 $q : A \to \mathbb{R}$가 값이 모두 $0$ 이상이고 $\sum_{a \in A} q(a) \le 1$인 함수이며 $p$가 $q$로 지배되면
   $$
   \operatorname{H}(p) \le -\sum_{a \in \operatorname{supp} p} p(a) \ln q(a)
   $$
   이다. 등호가 성립하는 것은 정확히 $p = q$일 때이다.
2. (깁스 부등식: 두 분포) $p, q \in \operatorname{PM}(A)$이고 $p$가 $q$로 지배되면
   $$
   \begin{aligned}
   &\operatorname{D}(p \,\|\, q) \\
   &= -\operatorname{H}(p) - \sum_{a \in \operatorname{supp} p} p(a) \ln q(a)
   \end{aligned}
   $$
   이고 $0 \le \operatorname{D}(p \,\|\, q)$이다. $\operatorname{D}(p \,\|\, q) = 0$인 것은 정확히 $p = q$일 때이다.
3. (균등 분포와의 비교) $q$가 $A$ 위의 균등 분포이면 모든 $p \in \operatorname{PM}(A)$가 $q$로 지배되고 $\operatorname{D}(p \,\|\, q) = \ln |A| - \operatorname{H}(p)$이다.
4. (점을 더하기와 옮기기) $p, q \in \operatorname{PM}(A)$이고 $p$가 $q$로 지배된다고 하자.
   - (i) $A \subseteq B$이고 $\tilde{p}$, $\tilde{q}$가 $A$에서 $p$, $q$와 같고 $B - A$에서 $0$인 $B$ 위의 함수이면, $\tilde{p}$는 $\tilde{q}$로 지배되고 $\operatorname{D}(\tilde{p} \,\|\, \tilde{q}) = \operatorname{D}(p \,\|\, q)$이다.
   - (ii) $\psi : B \to A$가 전단사이면 $p \circ \psi$는 $q \circ \psi$로 지배되고 $\operatorname{D}(p \circ \psi \,\|\, q \circ \psi) = \operatorname{D}(p \,\|\, q)$이다.
5. (곱) $p, q \in \operatorname{PM}(A)$, $p', q' \in \operatorname{PM}(B)$이고 $p$가 $q$로, $p'$이 $q'$으로 지배된다고 하자. $(a, b)$에서의 값이 $p(a)\,p'(b)$, $q(a)\,q'(b)$인 함수를 $r$, $s$라 하면 $r, s \in \operatorname{PM}(A \times B)$이고 $r$는 $s$로 지배되며
   $$
   \operatorname{D}(r \,\|\, s) = \operatorname{D}(p \,\|\, q) + \operatorname{D}(p' \,\|\, q')
   $$
   이다.
:::

:::english
$\operatorname{PM}(A)$, $\operatorname{supp} p$ and the entropy $\operatorname{H}(p)$ are as in the entry on the entropy of a finite distribution, sums are sums over a finite set, the uniform distribution is as in its entry, and $\ln$ is the natural logarithm. $A$ and $B$ are nonempty finite sets.

**Domination.** Let $u, v : A \to \mathbb{R}$ be functions all of whose values are at least $0$. We say that $u$ is **dominated** by $v$ if $u(a) = 0$ for every $a \in A$ with $v(a) = 0$. For $p, q \in \operatorname{PM}(A)$, $p$ is dominated by $q$ exactly when $\operatorname{supp} p \subseteq \operatorname{supp} q$.

**Relative entropy.** Let $p, q \in \operatorname{PM}(A)$ with $p$ dominated by $q$. If $a \in \operatorname{supp} p$ then $q(a) > 0$, so the real number $\operatorname{D}(p \,\|\, q) = \sum_{a \in \operatorname{supp} p} p(a) \ln \frac{p(a)}{q(a)}$ is defined. It is called the **relative entropy** of $p$ with respect to $q$. If $p$ is not dominated by $q$, we do not define $\operatorname{D}(p \,\|\, q)$.

The following hold.

1. (Gibbs' inequality for $q$ with sum at most $1$) Let $p \in \operatorname{PM}(A)$, and let $q : A \to \mathbb{R}$ be a function with all values at least $0$ and $\sum_{a \in A} q(a) \le 1$ such that $p$ is dominated by $q$. Then $\operatorname{H}(p) \le -\sum_{a \in \operatorname{supp} p} p(a) \ln q(a)$, with equality exactly when $p = q$.
2. (Gibbs' inequality for two distributions) If $p, q \in \operatorname{PM}(A)$ and $p$ is dominated by $q$, then $\operatorname{D}(p \,\|\, q) = -\operatorname{H}(p) - \sum_{a \in \operatorname{supp} p} p(a) \ln q(a)$ and $0 \le \operatorname{D}(p \,\|\, q)$. We have $\operatorname{D}(p \,\|\, q) = 0$ exactly when $p = q$.
3. (Comparison with the uniform distribution) If $q$ is the uniform distribution on $A$, then every $p \in \operatorname{PM}(A)$ is dominated by $q$, and $\operatorname{D}(p \,\|\, q) = \ln |A| - \operatorname{H}(p)$.
4. (Adding and transporting points) Let $p, q \in \operatorname{PM}(A)$ with $p$ dominated by $q$.
   - (i) If $A \subseteq B$ and $\tilde{p}$, $\tilde{q}$ are the functions on $B$ equal to $p$, $q$ on $A$ and to $0$ on $B - A$, then $\tilde{p}$ is dominated by $\tilde{q}$ and $\operatorname{D}(\tilde{p} \,\|\, \tilde{q}) = \operatorname{D}(p \,\|\, q)$.
   - (ii) If $\psi : B \to A$ is a bijection, then $p \circ \psi$ is dominated by $q \circ \psi$ and $\operatorname{D}(p \circ \psi \,\|\, q \circ \psi) = \operatorname{D}(p \,\|\, q)$.
5. (Products) Let $p, q \in \operatorname{PM}(A)$ and $p', q' \in \operatorname{PM}(B)$, with $p$ dominated by $q$ and $p'$ dominated by $q'$. If $r$, $s$ are the functions with values $p(a)\,p'(b)$, $q(a)\,q'(b)$ at $(a, b)$, then $r, s \in \operatorname{PM}(A \times B)$, $r$ is dominated by $s$, and $\operatorname{D}(r \,\|\, s) = \operatorname{D}(p \,\|\, q) + \operatorname{D}(p' \,\|\, q')$.
:::

## 직관

글자가 실제로는 $p$로 나오는데 우리는 $q$로 나온다고 믿는다고 합시다. 글자 $a$가 나왔을 때 우리가 느끼는 놀라움은 $-\ln q(a)$이고, 실제 빈도로 평균한 놀라움은 $-\sum p(a)\ln q(a)$입니다. 올바른 확률을 알았다면 평균은 $\operatorname{H}(p)$였을 것입니다. 상대 엔트로피는 이 둘의 차, 곧 잘못 믿은 탓에 더해진 놀라움입니다. 깁스 부등식은 이 차가 음수가 되지 않고, 바르게 믿었을 때만 $0$이라고 말합니다.

다른 읽는 법도 있습니다. $q$가 맞는지 관찰로 가려내려 할 때, $\operatorname{D}(p \,\|\, q)$가 클수록 적은 관찰로도 $q$가 틀렸음을 알아차리기 쉽습니다.

지배 조건은 "$q$가 절대로 일어나지 않는다고 말한 일은 $p$에서도 일어나지 않는다"는 뜻입니다. $q(a) = 0$인데 $p(a) > 0$이면 $\ln$의 분모가 $0$이 되어 식을 쓸 수 없습니다. 반대로 $p(a) = 0 < q(a)$인 점은 있어도 되고, 그 점은 합에 들어가지 않습니다.

상대 엔트로피는 $0$ 이상이고 두 분포가 같을 때만 $0$이어서 거리와 닮았지만, 거리는 아닙니다. $p$와 $q$를 바꾸면 값이 달라질 수 있고, 한쪽만 정해지기도 합니다.

## 증명

:::idea
$x \ge 0$, $y > 0$이면 $\operatorname{nlog}(x) \le -x\ln y + (y - x)$이다. $x = p(a)$, $y = q(a)$로 두고 더하면 뒤의 $y - x$는 모두 더해서 $0$ 이하가 된다.
:::

:::hint
$\operatorname{supp} p$가 아니라 $\operatorname{supp} q$ 위에서 더해 보자. $p(a) = 0 < q(a)$인 점에서 부등식은 무엇을 말하는가?
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (5)"처럼 쓴다.

**(1)의 증명.** $B_0 = \{a \in A : 0 < q(a)\}$로 두자. 지배된다는 가정에 의해 $\operatorname{supp} p \subseteq B_0$이다. $a \in B_0$이면 [[x-log-x-function|함수 −x ln x]]의 (6)에 의해
$$
\begin{aligned}
&\operatorname{nlog}(p(a)) \\
&\quad \le -p(a) \ln q(a) + (q(a) - p(a))
\end{aligned}
$$
이고, 등호가 성립하는 것은 정확히 $p(a) = q(a)$일 때이다. $A - B_0$에서는 $p(a) = q(a) = 0$이므로 합의 (5)의 (iii)에 의해 $B_0$ 위에서 왼쪽의 합은 $\operatorname{H}(p)$, $q(a)$의 합은 $\sum_{a \in A} q(a)$, $p(a)$의 합은 $1$이다. $B_0 - \operatorname{supp} p$에서 $p(a) \ln q(a) = 0$이다. 따라서 $B_0$ 위에서 더하면
$$
\begin{aligned}
\operatorname{H}(p) &\le -\sum_{a \in \operatorname{supp} p} p(a) \ln q(a) \\
&\quad + \Bigl(\sum_{a \in A} q(a) - 1\Bigr)
\end{aligned}
$$
이고, 괄호 안은 $0$ 이하이므로 부등식이 성립한다.

$p = q$이면 $\operatorname{H}(p) = -\sum_{a \in \operatorname{supp} p} p(a) \ln p(a)$([[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 (1)의 (iii))이므로 등호가 성립한다. 거꾸로 등호가 성립하면 더하기 전의 부등식이 모든 $a \in B_0$에서 등식이어야 한다. 어느 한 점에서라도 순부등식이면, 오른쪽에서 왼쪽을 뺀 $0$ 이상인 항들의 합이 양수가 되어 $\operatorname{H}(p)$가 위의 오른쪽보다 작기 때문이다. 그러므로 $B_0$에서 $p(a) = q(a)$이고, $A - B_0$에서는 둘 다 $0$이므로 $p = q$이다.

**(2)의 증명.** $a \in \operatorname{supp} p$이면 [[laws-of-logarithm|로그의 성질]]의 (2)에 의해 $\ln(p(a)/q(a)) = \ln p(a) - \ln q(a)$이다. $p(a)$를 곱해 더하면 등식이 나온다. $\sum_{a \in A} q(a) = 1$이므로 (1)을 쓰면 부등식과 등호 조건이 나온다.

**(3)의 증명.** 모든 $a$에서 $q(a) = 1/|A| > 0$이므로 $p$는 $q$로 지배된다. $\ln q(a) = -\ln |A|$이고 $\sum_{a \in \operatorname{supp} p} p(a) = 1$이므로 (2)의 등식의 오른쪽은 $-\operatorname{H}(p) + \ln |A|$이다.

**(4)의 증명.** (i) $\tilde{p}$, $\tilde{q}$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 (1)의 (ii)에 의해 $\operatorname{PM}(B)$의 원소이다. $\tilde{q}(b) = 0$인 $b$는 $B - A$의 원소이거나 $q(b) = 0$인 $A$의 원소이고, 두 경우 모두 $\tilde{p}(b) = 0$이다. $\operatorname{supp} \tilde{p} = \operatorname{supp} p$이고 이 집합에서 $\tilde{q} = q$이므로 두 합은 같다.

(ii) 두 함수는 같은 항목의 (2)에 의해 $\operatorname{PM}(B)$의 원소이다. $q(\psi(b)) = 0$이면 $p(\psi(b)) = 0$이다. $\psi$는 $\operatorname{supp}(p \circ \psi)$에서 $\operatorname{supp} p$로의 전단사를 주므로 합의 (3)에 의해 두 합은 같다.

**(5)의 증명.** $r$와 $s$의 값은 $0$ 이상이고 합의 (8)에 의해 그 합은 $1 \cdot 1 = 1$이다. $s(a, b) = 0$이면 $q(a) = 0$이거나 $q'(b) = 0$이므로 $p(a) = 0$이거나 $p'(b) = 0$이고, 따라서 $r(a, b) = 0$이다. $\operatorname{supp} r = \operatorname{supp} p \times \operatorname{supp} p'$이고 그 위에서
$$
\begin{aligned}
&r(a, b) \ln \frac{r(a, b)}{s(a, b)} \\
&\quad = p'(b) \cdot p(a) \ln \frac{p(a)}{q(a)} \\
&\qquad + p(a) \cdot p'(b) \ln \frac{p'(b)}{q'(b)}
\end{aligned}
$$
이다. 합의 (8)에 의해 첫째 항의 합은 $\operatorname{D}(p \,\|\, q)$, 둘째 항의 합은 $\operatorname{D}(p' \,\|\, q')$이다.
:::

## 예시와 반례

:::example[두 동전의 상대 엔트로피]
$A = \{0, 1\}$, $p = (1/2, 1/2)$, $q = (1/4, 3/4)$이면
$$
\begin{aligned}
\operatorname{D}(p \,\|\, q) &= \tfrac{1}{2}\ln 2 + \tfrac{1}{2}\ln\tfrac{2}{3} \\
&= \tfrac{1}{2}\ln\tfrac{4}{3} \approx 0.1438
\end{aligned}
$$
입니다. 둘째 항은 음수이지만 합은 양수입니다. 항마다 $0$ 이상인 것이 아니라 합이 $0$ 이상입니다.
:::

:::example[가장 큰 엔트로피를 다시 얻기]
(3)과 (2)를 함께 쓰면 $\ln |A| - \operatorname{H}(p) \ge 0$이고 등호는 $p$가 균등 분포일 때만 성립합니다. 이것은 [[bounds-of-entropy|엔트로피의 범위]]의 (2)입니다. 엔트로피가 $\ln |A|$에 얼마나 못 미치는지가 곧 균등 분포에 대한 상대 엔트로피입니다.
:::

:::counterexample[차례를 바꾸면 값이 달라지거나 정해지지 않는 경우]
첫 예시에서 차례를 바꾸면
$$
\begin{aligned}
\operatorname{D}(q \,\|\, p) &= \tfrac{1}{4}\ln\tfrac{1}{2} + \tfrac{3}{4}\ln\tfrac{3}{2} \\
&= \tfrac{3}{4}\ln 3 - \ln 2 \approx 0.1308
\end{aligned}
$$
로 $\operatorname{D}(p \,\|\, q) \approx 0.1438$과 다릅니다. 또 $p = (1, 0)$, $q = (1/2, 1/2)$이면 $\operatorname{D}(p \,\|\, q) = \ln 2$이지만, $p(1) = 0$이고 $q(1) = 1/2$이어서 $q$는 $p$로 지배되지 않으므로 $\operatorname{D}(q \,\|\, p)$는 정해지지 않습니다.
:::

:::counterexample[합이 1 보다 큰 함수와 비교한 경우]
$A = \{0, 1\}$, $p = (1/2, 1/2)$이고 $q(0) = q(1) = 1$이라 합시다. $-\sum p(a)\ln q(a) = 0$인데 $\operatorname{H}(p) = \ln 2 > 0$입니다. (1)에서 $q$의 합이 $1$ 이하라는 가정을 빼면 부등식이 깨질 수 있습니다.
:::

## 확인 질문

:::check[(1)에서 $q$의 합이 $1$보다 작으면 등호가 성립할 수 있는가?]
없습니다. 등호는 $p = q$일 때만 성립하는데 $p$의 합은 $1$입니다. 이때는 늘 $\operatorname{H}(p) < -\sum p(a)\ln q(a)$입니다.
:::

:::check[$|A| = 1$이면 상대 엔트로피는 무엇인가?]
$\operatorname{PM}(A)$의 원소가 하나뿐이므로 $p = q$이고 값은 $1 \cdot \ln 1 = 0$입니다.
:::
