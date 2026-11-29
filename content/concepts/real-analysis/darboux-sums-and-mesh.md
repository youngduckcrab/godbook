---
title: 메시가 작으면 다르부 합이 적분에 가깝다
title_en: Darboux Sums of Partitions with Small Mesh
aliases: [메시와 다르부 합, 메시가 작은 분할의 다르부 합, Darboux sums and mesh, upper sums converge as the mesh tends to zero]
kind: theorem
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: "[a, b] 위의 유계함수 f 에서, 메시가 충분히 작은 모든 분할의 상합은 상적분에, 하합은 하적분에 ε 보다 가깝다. f 가 적분가능하지 않아도 된다. 세분이 다르부 합을 바꾸는 양을 메시로 누르는 부등식, 분할 하나와 비교하는 부등식, 적분가능하면 메시가 작은 분할에서 상합과 하합이 적분에 가깝다는 것, 다르부 합이 메시로 수렴한다는 것을 적분가능성의 판정으로 쓴 꼴, 메시가 0 으로 가는 분할들의 다르부 합의 수열을 함께 진술한다."
requires: [set, subset, set-operations, mathematical-induction, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, bounded-function, supremum-of-function-values, sequence, limit-of-sequence, interval, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, telescoping-sum, partition-of-an-interval, refinement-of-a-partition, darboux-sums, refinement-and-darboux-sums, lower-and-upper-integrals, riemann-integral, integrability-criterion, dirichlet-function, mesh-of-a-partition]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "3.2 Existence of the Integral, Lemma 3.2.1 과 그 증명 (trench_real_analysis.tex:9439–9507), Lemma 3.2.4 와 그 증명 (tex:9619–9668), Theorem 3.2.9 의 증명 (tex:9793–9816); 연습문제 3.2.1, 3.2.3, 3.2.4 (tex:9829–9849)"
    checked: original
    note: "(1)은 출처 Lemma 3.2.1(tex:9439–9451, |f| ≤ M 이고 P′ 이 P 에 점 r 개를 더한 분할이면 S(P) ≥ S(P′) ≥ S(P) − 2Mr‖P‖, s 도 같은 꼴)과 같은 진술이다. 출처의 증명(tex:9453–9507)은 더할 점을 c_1, …, c_r 로 늘어놓고 P^{(j)} 를 차례로 만드는데, 이 항목은 Q − P 의 원소의 개수 d 에 대한 귀납으로 원소 하나 y 를 존재로 잡아 Q − {y} 로 내려가므로 점을 늘어놓지 않는다. 하합판은 출처가 연습문제 3.2.1(tex:9829–9830)로 둔다. (3)은 출처 Lemma 3.2.4(tex:9619–9632)와 같은 진술이고, 출처의 증명(tex:9634–9668)은 S(P_0) 가 상적분에 ε/2 보다 가까운 분할 P_0 = {x_0, …, x_{r+1}} 을 잡아 δ = ε/(4Kr) 로 두는데(K 는 |f| 의 상계), 이 δ 는 r = 0(P_0 = {a, b})이거나 K = 0 이면 정의되지 않는다. 이 항목은 비교할 분할을 P* 로 쓰고(P* 가 원소를 p + 1 개 가질 때) δ = ε/(2(K′ + 1)), K′ = 2B(p − 1) 로 두어 두 경우를 함께 다룬다. P_0 이라는 이름을 쓰지 않는 것은 균등 분할의 기호 P_n 과 섞이지 않게 하려는 것이다. 출처는 하합판을 연습문제 3.2.3(tex:9837–9844)으로 두는데, 그 연습문제의 식 '∫̲ f ≥ ∫̲ f − ε < s(P)' 는 s(P) 의 자리가 어긋난 오식이다(앞 Lemma 3.2.4 의 진술 tex:9628–9629 은 ∫̲ f ≥ s(P) > ∫̲ f − ε). (4)의 앞부분(적분가능하면 메시가 작은 분할에서 S(P) − s(P) < ε)은 출처 연습문제 3.2.4(tex:9846–9849)이다. 예시 '한 번 뛰는 계단함수'에서 상합과 하합의 차를 메시로 누르는 것은 출처 Theorem 3.2.9 의 증명(tex:9793–9816)이 단조함수에서 S(P) − s(P) ≤ ‖P‖(f(b) − f(a)) 를 얻는 것과 같은 발상이다. 반례 '메시가 작아도 상합과 하합의 차가 줄지 않는 함수'의 디리클레 함수는 출처 Example 3.1.5(tex:9037–9061)가 모든 분할에서 S(P) = b − a, s(P) = 0 을 계산하는 함수와 같다. 르베그 강의의 uniform-partitions-suffice 의 (1), (2)는 이 항목의 (1), (2)에서 P 를 균등 분할 P_n 으로 둔 꼴(메시가 h_n)이고, 그 (3)은 (6)을 균등 분할에 쓴 꼴이며 증명도 같은 논법이다. 이 항목은 그 항목을 쓰지 않는다. (2)는 출처 Lemma 3.2.4 의 증명(tex:9644–9662)이 식 (3.2.13)–(3.2.15)에서 얻는 S(P) ≤ S(P_0) + 2Kr‖P‖ 를 진술로 올린 것이다(출처의 r 이 이 항목의 p − 1 이다). 확인 질문 '(1)에서 $|f| \\le 3$이고 $\\operatorname{mesh} P = 1/10$인 분할 $P$에 점 두 개를 더하면 상합은 많아야 얼마 줄어드는가?'는 Lemma 3.2.1 의 부등식 S(P) − S(P′) ≤ 2Mr‖P‖ 에 M = 3, r = 2, ‖P‖ = 1/10 을 넣는 것과 같다."
  - ref: lebl-basic-analysis
    loc: 5.1절(5.1.4 소절) 연습문제 5.1.3, 5.1.5 (p.189), 연습문제 5.1.12 (p.190); 5.1절(5.1.2 소절) Example 5.1.11 (p.186), Example 5.1.12 (p.186–187); 5.1절(5.1.1 소절) Example 5.1.4 (p.183)
    checked: original
    note: "(5)는 출처 연습문제 5.1.12(p.190, Challenging: f ∈ R[a, b] 인 것은 정확히 어떤 I 가 있어 모든 ε 에 δ 가 있고, 모든 Δx_i < δ 인 분할에서 |L(P, f) − I| < ε, |U(P, f) − I| < ε 일 때이며, 그때 I = ∫ f)와 같은 진술이다. 출처 연습문제 5.1.3(p.189)은 U(P_k, f) − L(P_k, f) → 0 인 분할의 열이 있으면 f 가 적분가능하고 적분이 lim U(P_k, f) = lim L(P_k, f) 라는 것을 보이라는 물음으로, (6)처럼 분할의 열을 쓰지만 메시 대신 상합과 하합의 차가 0 으로 간다는 것을 가정한다. 예시 '한 번 뛰는 계단함수'의 함수는 출처 연습문제 5.1.5(p.189, [−1, 1] 에서 0 에서 뛰는 함수)와 Example 5.1.12(p.186–187)의 함수와 같은 발상(한 점에서 한 번 뛰는 함수)이다. 반례 '메시가 작아도 상합과 하합의 차가 줄지 않는 함수'의 디리클레 함수는 출처 Example 5.1.4(p.183)가 모든 분할에서 m_i = 0, M_i = 1 을 계산하는 함수와 같다. 확인 질문 '값이 $k$인 상수함수에서 (3)의 $\\delta$는 어떻게 잡을 수 있는가?'는 출처 Example 5.1.11(p.186)이 상수함수에서 하합과 상합이 모두 c(b − a) 라는 것으로 적분을 구하는 것과 같은 대상이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 표본점 고르기를 한 좌표씩 바꾸는 귀납으로 바꿨고 Trench Lemma 3.2.4 의 δ 를 고쳐 썼다"
added: 2026-11-29
---

:::statement
$[a, b]$의 분할과 그 점, 작은 구간, 길이 $\Delta x_i$는 [[partition-of-an-interval]]의 것이고, 세분은 [[refinement-of-a-partition]]의 것이며, 메시 $\operatorname{mesh} P$는 [[mesh-of-a-partition]]의 것이다. 다르부 합 $L(P, f)$, $U(P, f)$는 [[darboux-sums]]의 것이고, 하적분 $\underline{\int_a^b} f$와 상적분 $\overline{\int_a^b} f$는 [[lower-and-upper-integrals]]의 것이며, 리만 적분가능과 $\int_a^b f$는 [[riemann-integral]]의 것이다. 원소의 개수는 [[finite-set]]의 것이고, 수열과 그 수렴은 [[sequence]], [[limit-of-sequence]]의 것이다. 아래에서 $a$, $b$는 $a < b$인 실수이고, $f : [a, b] \to \mathbb{R}$는 유계이다.

1. (세분과 메시) 실수 $B$가 $[a, b]$의 모든 $x$에서 $|f(x)| \le B$를 만족하고, $Q$가 $[a, b]$의 분할 $P$의 세분이며, $Q - P$가 원소를 $d$개 갖는다고 하자. 그러면
   $$
   \begin{aligned}
   0 &\le U(P, f) - U(Q, f) \\
   &\le 2Bd \operatorname{mesh} P, \\
   0 &\le L(Q, f) - L(P, f) \\
   &\le 2Bd \operatorname{mesh} P
   \end{aligned}
   $$
   이다.
2. (분할 하나와 비교하기) 실수 $B$가 $[a, b]$의 모든 $x$에서 $|f(x)| \le B$를 만족하고, $P^\ast$가 원소를 $p + 1$개 갖는 $[a, b]$의 분할이라 하자. 그러면 $[a, b]$의 모든 분할 $P$에서
   $$
   \begin{aligned}
   U(P, f) &\le U(P^\ast, f) \\
   &\quad + 2B(p - 1)\operatorname{mesh} P, \\
   L(P, f) &\ge L(P^\ast, f) \\
   &\quad - 2B(p - 1)\operatorname{mesh} P
   \end{aligned}
   $$
   이다.
3. (메시가 작으면) 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $\operatorname{mesh} P < \delta$인 $[a, b]$의 모든 분할 $P$에서
   $$
   \begin{aligned}
   \overline{\int_a^b} f \le U(P, f) &< \overline{\int_a^b} f + \varepsilon, \\
   \underline{\int_a^b} f - \varepsilon < L(P, f) &\le \underline{\int_a^b} f
   \end{aligned}
   $$
   이다. $f$가 적분가능하지 않아도 된다.
4. (적분가능하면) $f$가 적분가능하면, 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $\operatorname{mesh} P < \delta$인 $[a, b]$의 모든 분할 $P$에서 $U(P, f) - L(P, f) < \varepsilon$이고
   $$
   \begin{aligned}
   0 &\le U(P, f) - \int_a^b f < \varepsilon, \\
   0 &\le \int_a^b f - L(P, f) < \varepsilon
   \end{aligned}
   $$
   이다.
5. (메시로 하는 판정) 실수 $I$에 대하여 다음 두 조건은 서로 같은 말이다.
   - (i) $f$는 적분가능하고 $\int_a^b f = I$이다.
   - (ii) 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $\operatorname{mesh} P < \delta$인 $[a, b]$의 모든 분할 $P$에서 $|U(P, f) - I| < \varepsilon$이고 $|L(P, f) - I| < \varepsilon$이다.
6. (메시가 $0$으로 가는 분할들) 자연수 $k$마다 $[a, b]$의 분할 $P^{(k)}$가 식이나 이미 정해진 대상으로 하나씩 정해져 있고(괄호 안의 $k$는 번호이다), $k$번째 항이 $\operatorname{mesh} P^{(k)}$인 수열이 $0$으로 수렴한다고 하자. 그러면 $k$번째 항이 $U(P^{(k)}, f)$인 수열은 $\overline{\int_a^b} f$로, $L(P^{(k)}, f)$인 수열은 $\underline{\int_a^b} f$로 수렴한다. 특히 $f$가 적분가능하면 두 수열은 모두 $\int_a^b f$로 수렴한다.
:::

:::english
Partitions of $[a, b]$, their points, subintervals, and lengths $\Delta x_i$ are those of the entry on partitions of an interval; refinements are those of the entry on refinements of a partition; and the mesh $\operatorname{mesh} P$ is that of the entry on the mesh of a partition. The Darboux sums $L(P, f)$, $U(P, f)$ are those of the entry on Darboux sums; the lower integral $\underline{\int_a^b} f$ and upper integral $\overline{\int_a^b} f$ are those of the entry on lower and upper integrals; and Riemann integrability and $\int_a^b f$ are those of the entry on the Riemann integral. The number of elements is that of the entry on finite sets, and sequences and their convergence are those of the entries on sequences and limits of sequences. Below, $a$ and $b$ are real numbers with $a < b$, and $f : [a, b] \to \mathbb{R}$ is bounded.

1. (Refinements and the mesh) Suppose a real number $B$ satisfies $|f(x)| \le B$ for all $x$ in $[a, b]$, $Q$ is a refinement of a partition $P$ of $[a, b]$, and $Q - P$ has $d$ elements. Then
   $$
   \begin{aligned}
   0 &\le U(P, f) - U(Q, f) \\
   &\le 2Bd \operatorname{mesh} P, \\
   0 &\le L(Q, f) - L(P, f) \\
   &\le 2Bd \operatorname{mesh} P .
   \end{aligned}
   $$
2. (Comparing with one partition) Suppose a real number $B$ satisfies $|f(x)| \le B$ for all $x$ in $[a, b]$, and $P^\ast$ is a partition of $[a, b]$ with $p + 1$ elements. Then for every partition $P$ of $[a, b]$
   $$
   \begin{aligned}
   U(P, f) &\le U(P^\ast, f) \\
   &\quad + 2B(p - 1)\operatorname{mesh} P, \\
   L(P, f) &\ge L(P^\ast, f) \\
   &\quad - 2B(p - 1)\operatorname{mesh} P .
   \end{aligned}
   $$
3. (Small mesh) For every positive number $\varepsilon$ there is a positive number $\delta$ such that for every partition $P$ of $[a, b]$ with $\operatorname{mesh} P < \delta$
   $$
   \begin{aligned}
   \overline{\int_a^b} f \le U(P, f) &< \overline{\int_a^b} f + \varepsilon, \\
   \underline{\int_a^b} f - \varepsilon < L(P, f) &\le \underline{\int_a^b} f .
   \end{aligned}
   $$
   The function $f$ need not be integrable.
4. (Integrable functions) If $f$ is integrable, then for every positive number $\varepsilon$ there is a positive number $\delta$ such that for every partition $P$ of $[a, b]$ with $\operatorname{mesh} P < \delta$ we have $U(P, f) - L(P, f) < \varepsilon$ and
   $$
   \begin{aligned}
   0 &\le U(P, f) - \int_a^b f < \varepsilon, \\
   0 &\le \int_a^b f - L(P, f) < \varepsilon .
   \end{aligned}
   $$
5. (A test by the mesh) For a real number $I$, the following two conditions are equivalent.
   - (i) $f$ is integrable and $\int_a^b f = I$.
   - (ii) For every positive number $\varepsilon$ there is a positive number $\delta$ such that for every partition $P$ of $[a, b]$ with $\operatorname{mesh} P < \delta$ we have $|U(P, f) - I| < \varepsilon$ and $|L(P, f) - I| < \varepsilon$.
6. (Partitions whose mesh tends to $0$) Suppose that for each natural number $k$ a partition $P^{(k)}$ of $[a, b]$ is given by a formula or an already determined object (the $k$ in parentheses is an index), and the sequence whose $k$-th term is $\operatorname{mesh} P^{(k)}$ converges to $0$. Then the sequence whose $k$-th term is $U(P^{(k)}, f)$ converges to $\overline{\int_a^b} f$, and the one whose $k$-th term is $L(P^{(k)}, f)$ converges to $\underline{\int_a^b} f$. In particular, if $f$ is integrable, both sequences converge to $\int_a^b f$.
:::

## 직관

[[lower-and-upper-integrals|하적분과 상적분]]은 상합이 상적분에 가까운 분할이 "어딘가에" 있다고 말할 뿐입니다. 그 분할은 함수에 맞춰 특정한 점 둘레를 잘게 자른 것일 수 있습니다. 이 항목은 그런 맞춤이 필요 없다는 것을 보입니다. 작은 구간이 모두 충분히 짧기만 하면, 어디를 어떻게 잘랐든 상합은 상적분에 가깝습니다.

까닭은 (1)입니다. 분할에 점을 하나 더하면 상합은 그 점이 떨어진 작은 구간 하나에서만 바뀌고, 그 구간의 길이는 메시 이하이며 함숫값은 $-B$와 $B$ 사이에 있으므로 바뀌는 양은 많아야 $2B \operatorname{mesh} P$입니다. 잘 맞춘 분할 $P^\ast$의 점 가운데 $P$에 없는 것은 양 끝 $a$, $b$를 빼면 많아야 $p - 1$개이므로, $P$는 $P \cup P^\ast$보다 상합이 많아야 $2B(p - 1)\operatorname{mesh} P$ 클 뿐이고 $P \cup P^\ast$는 $P^\ast$보다 상합이 크지 않습니다((2)). 메시를 작게 하면 이 덧붙는 몫이 작아집니다.

적분가능성은 (3)에 쓰이지 않습니다. 적분가능하지 않은 함수에서도 메시가 작은 분할의 상합은 상적분에, 하합은 하적분에 가깝습니다. 다만 그때는 두 값이 서로 달라서 상합과 하합의 차가 줄지 않습니다.

## 증명

:::idea
(1)은 $Q - P$의 원소의 개수에 대한 귀납이고, 점 하나를 더할 때의 [[refinement-and-darboux-sums|세분과 다르부 합]]의 (1)의 등식에 $|f| \le B$와 "세분은 메시를 키우지 않는다"를 넣는다. (2)는 $P \cup P^\ast$에 (1)을 쓴다. (3)은 상적분과 하적분에 가까운 분할 $P^\ast$ 하나를 잡고 (2)의 덧붙는 몫을 메시로 작게 한다.
:::

:::hint
$Q' = Q - \{y\}$의 $k$번째 작은 구간에 $y$를 더하면 상합의 감소량은 $(M_k - M')(y - z_{k-1}) + (M_k - M'')(z_k - y)$이고, 괄호 안은 $0$ 이상 $2B$ 이하이며 $z_k - z_{k-1} \le \operatorname{mesh} Q' \le \operatorname{mesh} P$이다.
:::

:::hint
(3): $K = 2B(p - 1)$이 $0$일 수도 있으므로 $\delta = \varepsilon/(2(K + 1))$로 둔다.
:::

:::proof
실수의 계산은 [[real-number-arithmetic]]의 (K1)–(K12)로, 순서는 [[real-order-axioms]]와 [[order-properties-of-reals]]로 다루며, 그 (10)에 의해 정수 사이의 부등식도 실수의 부등식으로 읽는다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7)로 다룬다. "분할 ($k$)", "세분 ($k$)", "메시 ($k$)", "다르부 ($k$)", "세분과 합 ($k$)", "상적분 ($k$)"은 각각 [[partition-of-an-interval]], [[refinement-of-a-partition]], [[mesh-of-a-partition]], [[darboux-sums]], [[refinement-and-darboux-sums]], [[lower-and-upper-integrals]]의 번호이다.

**작은 사실.** 실수 $B$가 $[a, b]$의 모든 $x$에서 $|f(x)| \le B$를 만족하면 [[absolute-value]]의 (2)에 의해 $0 \le |f(a)| \le B$이므로 $0 \le B$이고, 그 (7)에 의해 모든 $x$에서 $-B \le f(x) \le B$이다. 따라서 $c < d$, $[c, d] \subseteq [a, b]$, $u \in [c, d]$이면 [[supremum-of-function-values]]의 첫째 목록 둘째·넷째 문장과 [[upper-bound-and-supremum]]의 상한·하한의 정의($-B$는 $f([c, d])$의 하계, $B$는 상계)에 의해
$$
\begin{aligned}
-B &\le \inf f([c, d]) \le f(u) \\
&\le \sup f([c, d]) \le B
\end{aligned}
$$
이다. 이것을 (가)라 부른다.

**1의 증명.** $P$를 고정하자. 세분 (1)에 의해 $Q - P$는 유한집합이므로 $d$는 $0$ 이상인 정수이다. $0$ 이상의 정수 $d$에 대한 명제 $S_d$를 "$Q - P$가 원소를 $d$개 갖는 $P$의 모든 세분 $Q$에서 (1)의 두 부등식이 성립한다"로 두고 시작점 $0$인 [[mathematical-induction|수학적 귀납법]]으로 보인다.

$d = 0$이면 세분 (1)에 의해 $Q = P$이고, 네 차는 모두 $0$이며 $2B \cdot 0 \cdot \operatorname{mesh} P = 0$이다.

$S_d$가 참이라 하고 $Q - P$가 원소를 $d + 1$개 갖는 세분 $Q$를 생각하자. $d + 1 \ge 1$이므로 [[finite-set]]의 (F2)와 [[number-of-elements-is-unique]]에 의해 $Q - P \ne \emptyset$이고, 따라서 $Q \ne P$이고, 세분 (4)에 의해 $Q - P$의 원소 $y$가 있으며, $Q' = Q - \{y\}$는 $P$의 세분이고 $Q' - P$는 원소를 $d$개 가지며, $Q$는 $Q'$에 세분 (3)의 방법으로 점 $y$를 더한 것이다. 귀납 가정에 의해 $Q'$에서 두 부등식이 성립한다. $Q'$의 점을 $z_0, \dots, z_s$라 하고, 세분 (3)의 (i)에 의해 $z_{k-1} < y < z_k$인 정수 $k$를 생각하자. $Q'$과 $f$의 $k$번째 하한·상한을 $m_k$, $M_k$라 하고 세분과 합 (1)의 $m'$, $m''$, $M'$, $M''$을 쓰면
$$
\begin{aligned}
&U(Q', f) - U(Q, f) \\
&\quad = (M_k - M')(y - z_{k-1}) \\
&\qquad + (M_k - M'')(z_k - y)
\end{aligned}
$$
이고 $M' \le M_k$, $M'' \le M_k$이다. (가)에 의해 $M_k \le B$이고, $y \in [z_{k-1}, y]$이므로 $-B \le M'$, $y \in [y, z_k]$이므로 $-B \le M''$이다. 따라서 $0 \le M_k - M' \le 2B$, $0 \le M_k - M'' \le 2B$이고, $y - z_{k-1}$과 $z_k - y$는 양수이므로([[order-properties-of-reals]]의 (4)의 (iii), (2)의 (iii))
$$
\begin{aligned}
0 &\le U(Q', f) - U(Q, f) \\
&\le 2B(y - z_{k-1}) + 2B(z_k - y) \\
&= 2B(z_k - z_{k-1})
\end{aligned}
$$
이다. 메시 (1)에 의해 $z_k - z_{k-1} \le \operatorname{mesh} Q'$이고, $Q'$은 $P$의 세분이므로 메시 (4)의 (ii)에 의해 $\operatorname{mesh} Q' \le \operatorname{mesh} P$이다. $0 \le B$이므로 $2B(z_k - z_{k-1}) \le 2B \operatorname{mesh} P$이다. 하합에서도 세분과 합 (1)의 하합의 등식과 $m_k \le m'$, $m_k \le m''$, (가)에서 나온 $-B \le m_k$, $m' \le f(y) \le B$, $m'' \le f(y) \le B$에 의해 $0 \le m' - m_k \le 2B$, $0 \le m'' - m_k \le 2B$이므로 같은 계산으로 $0 \le L(Q, f) - L(Q', f) \le 2B \operatorname{mesh} P$이다. 귀납 가정과 더하면
$$
\begin{aligned}
&U(P, f) - U(Q, f) \\
&\quad = \bigl(U(P, f) - U(Q', f)\bigr) \\
&\qquad + \bigl(U(Q', f) - U(Q, f)\bigr) \\
&\quad \le 2Bd \operatorname{mesh} P + 2B \operatorname{mesh} P \\
&\quad = 2B(d + 1)\operatorname{mesh} P
\end{aligned}
$$
이고, 이 값은 $0$ 이상인 두 수의 합이므로 $0$ 이상이다. 하합도 같은 식으로 $0 \le L(Q, f) - L(P, f) \le 2B(d + 1)\operatorname{mesh} P$이다. 따라서 $S_{d+1}$이 참이다.

**2의 증명.** 분할 (1)에 의해 $p \ge 1$이다. $P$를 $[a, b]$의 분할이라 하고 $P' = P \cup P^\ast$로 두자. 세분 (2)에 의해 $P'$은 $P$와 $P^\ast$의 공통 세분이다. 집합의 계산으로 $P' - P = P^\ast - P$이고, $a, b \in P$이므로 $P^\ast - P \subseteq P^\ast - \{a, b\}$이다. $P^\ast$는 원소를 $p + 1$개 갖고 $a \in P^\ast$이므로 [[adding-or-removing-an-element]]의 (b)에 의해 $P^\ast - \{a\}$는 원소를 $p$개 갖고, $b \ne a$이고 $b \in P^\ast$이므로 $b \in P^\ast - \{a\}$이며, 다시 (b)에 의해 $(P^\ast - \{a\}) - \{b\} = P^\ast - \{a, b\}$는 원소를 $p - 1$개 갖는다. [[subset-of-finite-set]]의 (1)에 의해 $P' - P$가 원소를 $d$개 가지면 $d \le p - 1$이다.

(1)을 $P$와 그 세분 $P'$에 쓰고 $0 \le B$, $0 < \operatorname{mesh} P$(메시 (1))를 쓰면 $U(P, f) - U(P', f) \le 2Bd \operatorname{mesh} P \le 2B(p - 1)\operatorname{mesh} P$이다. $P'$은 $P^\ast$의 세분이므로 세분과 합 (2)에 의해 $U(P', f) \le U(P^\ast, f)$이다. 더하면 $U(P, f) \le U(P^\ast, f) + 2B(p - 1)\operatorname{mesh} P$이다. 하합에서는 (1)에서 $L(P', f) - L(P, f) \le 2B(p - 1)\operatorname{mesh} P$이고 세분과 합 (2)에서 $L(P^\ast, f) \le L(P', f)$이므로 $L(P^\ast, f) - 2B(p - 1)\operatorname{mesh} P \le L(P, f)$이다.

**3의 증명.** $\varepsilon > 0$이라 하자. $f$가 유계이므로 [[bounded-function]]의 정의에 의해 모든 $x$에서 $|f(x)| \le B$인 실수 $B$가 있다. 상적분 (4)를 $\varepsilon/2$에 쓰면([[order-properties-of-reals]]의 (8)에 의해 $\varepsilon/2 > 0$) $\underline{\int_a^b} f - \varepsilon/2 < L(P^\ast, f)$와 $U(P^\ast, f) < \overline{\int_a^b} f + \varepsilon/2$가 함께 성립하는 $[a, b]$의 분할 $P^\ast$가 있다. $P^\ast$가 원소를 $p + 1$개 갖는다고 하고 $K = 2B(p - 1)$로 두면 $0 \le B$, $0 \le p - 1$에서 $0 \le K$이다. $\delta = \varepsilon/(2(K + 1))$로 두면 $K + 1 > 0$이므로 $\delta > 0$이고 $(K + 1)\delta = \varepsilon/2$이다.

$P$를 $\operatorname{mesh} P < \delta$인 분할이라 하자. $0 \le K$이므로 $K \operatorname{mesh} P \le K\delta$이고, $\delta > 0$이므로 $K\delta < K\delta + \delta = \varepsilon/2$이다. (2)에 의해
$$
\begin{aligned}
U(P, f) &\le U(P^\ast, f) + K \operatorname{mesh} P \\
&< \overline{\int_a^b} f + \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \overline{\int_a^b} f + \varepsilon
\end{aligned}
$$
이고, 같은 방법으로 $L(P, f) \ge L(P^\ast, f) - K \operatorname{mesh} P > \underline{\int_a^b} f - \varepsilon/2 - \varepsilon/2$이다. 왼쪽과 오른쪽의 나머지 부등식 $\overline{\int_a^b} f \le U(P, f)$와 $L(P, f) \le \underline{\int_a^b} f$는 상적분 (2)이다.

**4의 증명.** $f$가 적분가능하면 [[riemann-integral]]의 정의에 의해 $\underline{\int_a^b} f = \overline{\int_a^b} f = \int_a^b f$이다. $\varepsilon > 0$에 대하여 (3)을 $\varepsilon/2$에 써서 $\delta$를 얻는다. $\operatorname{mesh} P < \delta$이면 $\int_a^b f \le U(P, f) < \int_a^b f + \varepsilon/2$이고 $\int_a^b f - \varepsilon/2 < L(P, f) \le \int_a^b f$이다. 그래서 $0 \le U(P, f) - \int_a^b f < \varepsilon/2 < \varepsilon$, $0 \le \int_a^b f - L(P, f) < \varepsilon/2 < \varepsilon$이고, 두 부등식을 더하면 $U(P, f) - L(P, f) < \varepsilon$이다.

**5의 증명.** (i)에서 (ii): $\varepsilon > 0$에 대하여 (4)의 $\delta$를 쓰면 $\operatorname{mesh} P < \delta$인 분할에서 $|U(P, f) - I| = U(P, f) - I < \varepsilon$이고 $|L(P, f) - I| = I - L(P, f) < \varepsilon$이다([[absolute-value]]의 (1), (3)).

(ii)에서 (i): $\varepsilon > 0$이라 하자. (ii)를 $\varepsilon/2$에 써서 $\delta$를 얻고, 메시 (5)에 의해 $\operatorname{mesh} P < \delta$인 분할 $P$가 있다. [[absolute-value]]의 (8)에 의해 $U(P, f) < I + \varepsilon/2$이고 $I - \varepsilon/2 < L(P, f)$이므로 $U(P, f) - L(P, f) < \varepsilon$이다. $\varepsilon$은 아무 양수였으므로 [[integrability-criterion|리만 적분가능성의 판정]]의 (1)에 의해 $f$는 적분가능하다. 다음으로 $\varepsilon > 0$이라 하고 같은 방법으로 $\operatorname{mesh} P < \delta$이고 $|U(P, f) - I| < \varepsilon$, $|L(P, f) - I| < \varepsilon$인 분할 $P$를 잡는다. [[riemann-integral]]의 (1)에 의해 $L(P, f) \le \int_a^b f \le U(P, f)$이므로 $\int_a^b f - I \le U(P, f) - I < \varepsilon$이고 $I - \int_a^b f \le I - L(P, f) < \varepsilon$이며, [[absolute-value]]의 (7)에 의해 $|\int_a^b f - I| < \varepsilon$이다. 이것이 모든 양수 $\varepsilon$에서 성립하므로 [[order-properties-of-reals]]의 (9)에 의해 $|\int_a^b f - I| \le 0$이고, [[absolute-value]]의 (2)에 의해 $\int_a^b f = I$이다.

**6의 증명.** [[sequence]]의 (1)에 의해 $\operatorname{mesh} P^{(k)}$, $U(P^{(k)}, f)$, $L(P^{(k)}, f)$를 $k$번째 항으로 하는 수열이 정해진다. $\varepsilon > 0$에 대하여 (3)의 $\delta$를 잡는다. 메시의 수열이 $0$으로 수렴하므로 [[limit-of-sequence]]의 정의에 의해 자연수 $M$이 있어 $k \ge M$이면 $|\operatorname{mesh} P^{(k)} - 0| < \delta$이고, 메시 (1)에 의해 $\operatorname{mesh} P^{(k)} > 0$이므로 $\operatorname{mesh} P^{(k)} < \delta$이다([[absolute-value]]의 (1)). (3)에 의해 그런 $k$에서 $0 \le U(P^{(k)}, f) - \overline{\int_a^b} f < \varepsilon$이므로 $|U(P^{(k)}, f) - \overline{\int_a^b} f| < \varepsilon$이고, 하합도 $|L(P^{(k)}, f) - \underline{\int_a^b} f| < \varepsilon$이다. 따라서 두 수열은 각각 상적분과 하적분으로 수렴한다. $f$가 적분가능하면 [[riemann-integral]]의 정의에 의해 두 값이 모두 $\int_a^b f$이다. $\blacksquare$
:::

## 예시와 반례

:::example[한 번 뛰는 계단함수]
$[0, 2]$ 위에서 $x < 1$이면 $f(x) = 0$, $1 \le x$이면 $f(x) = 1$인 함수 $f$를 봅시다. $|f(x)| \le 1$입니다. 점이 $x_0, \dots, x_n$인 분할 $P$에서 $1$이 든 작은 구간을 봅니다.

- $1 \in P$이고 $x_k = 1$이면($1 \le k \le n - 1$): $i \le k - 1$인 작은 구간은 $[0, 1)$ 안에 있어 $m_i = M_i = 0$, $[x_{k-1}, 1]$에서는 $m_k = 0$, $M_k = 1$, $i \ge k + 1$인 작은 구간에서는 $m_i = M_i = 1$입니다. [[telescoping-sum|망원 합]]으로 $U(P, f) = x_n - x_{k-1} = 2 - x_{k-1}$, $L(P, f) = x_n - x_k = 1$입니다.
- $1 \notin P$이고 $x_{k-1} < 1 < x_k$이면: $k$번째 작은 구간에서만 $m_k = 0$, $M_k = 1$이고, 같은 계산으로 $U(P, f) = 2 - x_{k-1}$, $L(P, f) = 2 - x_k$입니다.

어느 경우나 $0 \le U(P, f) - 1 = 1 - x_{k-1} \le \Delta x_k$이고 $0 \le 1 - L(P, f) \le \Delta x_k$이므로, 두 차는 $\operatorname{mesh} P$ 이하입니다. 그래서 (5)의 (ii)가 $I = 1$, $\delta = \varepsilon$으로 성립하고, $f$는 적분가능하며 $\int_0^2 f = 1$입니다.
:::

:::counterexample[메시가 작아도 상합과 하합의 차가 줄지 않는 함수]
$[a, b]$ 위의 디리클레 함수 $D$에서는 [[dirichlet-function|디리클레 함수]]의 (3)에 의해 모든 분할에서 $U(P, D) = b - a$, $L(P, D) = 0$입니다. 그래서 (3)은 아무 $\delta$로나 성립합니다(상적분이 $b - a$, 하적분이 $0$입니다). 그러나 메시를 아무리 작게 해도 $U(P, D) - L(P, D) = b - a$이므로 (4)의 결론은 성립하지 않습니다. (4)는 적분가능하다는 가정이 있어야 합니다.
:::

## 확인 질문

:::check[(1)에서 $|f| \le 3$이고 $\operatorname{mesh} P = 1/10$인 분할 $P$에 점 두 개를 더하면 상합은 많아야 얼마 줄어드는가?]
$2 \cdot 3 \cdot 2 \cdot (1/10) = 6/5$입니다. (1)을 $B = 3$, $d = 2$에 쓰면 $0 \le U(P, f) - U(Q, f) \le 2Bd \operatorname{mesh} P = 6/5$입니다. 상합은 늘지 않습니다.
:::

:::check[값이 $k$인 상수함수에서 (3)의 $\delta$는 어떻게 잡을 수 있는가?]
아무 양수나 됩니다. [[darboux-sums|다르부 하합과 상합]]의 (5)에 의해 모든 분할에서 $U(P, f) = L(P, f) = k(b - a)$이고, [[lower-and-upper-integrals|하적분과 상적분]]의 (6)에 의해 상적분과 하적분도 $k(b - a)$이므로 (3)의 부등식이 모든 분할에서 성립합니다.
:::
