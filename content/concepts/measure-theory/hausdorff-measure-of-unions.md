---
title: 합집합의 하우스도르프 측도
title_en: Hausdorff Measure of Unions
aliases: [하우스도르프 측도의 준가법성, 떨어진 집합의 하우스도르프 측도, subadditivity of Hausdorff measure, metric outer measure property]
kind: theorem
field: measure-theory
msc: ["28A78"]
level: undergrad
summary: "유한 개의 합집합의 하우스도르프 측도는 측도의 합 이하이고, 덮개열의 족이 함수로 주어진 집합열에서도 그 합집합의 측도를 덮개의 합으로 누를 수 있다. 가산집합은 양의 지수에서 측도가 0 이고, 서로 양의 거리만큼 떨어진 집합들의 측도는 더해진다."
requires: [well-ordering-principle, countably-infinite-set, rationals-are-countable, power-of-a-real-number, geometric-series, metric-space, diameter, pairing-of-natural-numbers, sequence-of-sets, extended-nonnegative-reals, series-in-extended-nonnegative-reals, nonnegative-double-series, hausdorff-measure]
proof: full
sources:
  - ref: semmes-hausdorff-measure
    loc: "6절 (6.2)–(6.4) (p.7), 8절 (8.1)–(8.9) (p.9), 10절 (10.12)–(10.14) (p.12), 11절 (11.12)–(11.14) (p.13)"
    checked: original
    note: "출처 (8.2)는 δ 를 두지 않은 하우스도르프 함량에서 모든 집합열 A_1, A_2, … 의 준가법성을 보이고, 10절과 11절에서 H^α_δ 와 H^α 도 가산 준가법이라고 적는다. 그 증명은 각 j 마다 (8.4)를 만족하는 덮개 {E_{j,l}}_l 을 잡는다. 이 항목의 (2)는 덮개열들이 함수 하나로 주어져 있다고 가정한 꼴이고, (1)은 유한 개의 집합이다. (1)의 마지막 문장은 (6.3)을 H^s 에 대해 적은 것이다. 임의의 집합열에 대한 준가법성은 싣지 않는다. (3)은 (8.9)를 H^s 에 대해 적은 것이다. (4)의 (i)은 (10.13)·(10.14)와 (11.14)의 내용이다. 출처는 지름이 δ 보다 작은 집합으로 덮고 두 집합의 거리가 δ 이상이라 두며, 이 항목은 지름이 δ 이하인 집합으로 덮고 δ < η 라 둔다."
  - ref: nechba-hausdorff-measure-introduction
    loc: "3.1절 Proposition 2와 그 증명 (p.16); 3.4절 Theorem 3 (p.23)"
    checked: original
    note: "출처 Proposition 2 는 H^s 가 외측도이고 거리 외측도이며 보렐 측도라고 하고, ii)의 증명이 이 항목 (4)의 (i)과 같은 생각이다. 출처 iii)은 카라테오도리의 정리로 보렐집합에서 측도임을 얻는다. 이 항목은 보렐집합에 관한 진술을 싣지 않는다. (3)은 출처 Theorem 3 의 증명에서 가산집합의 H^s 가 s > 0 에서 0 이라고 적은 부분과 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
거리공간은 [[metric-space]]의 것이고, $s$-지름값 $\operatorname{dm}_s$, $\delta$-덮개열, $\mathscr{H}^s_\delta$와 하우스도르프 측도 $\mathscr{H}^s$는 [[hausdorff-measure]]의 것이다. $[0, \infty]$의 유한 합 $\sum_{j=1}^{N}$과 원소열의 합 $\sum_{j=1}^{\infty}$는 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 것이고, 집합열은 [[sequence-of-sets|집합열]]의 것이다. $\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것이고, 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 아래에서 $(X, d)$는 거리공간, $s$는 $0$ 이상인 실수, $\delta$는 양의 실수이고, $(E_j)$는 $X$의 집합열이다.

1. (유한 개의 합집합) $N$이 $0$ 이상인 정수이면
   $$
   \begin{gathered}
   \mathscr{H}^s_\delta\Bigl( \bigcup_{j=1}^{N} E_j \Bigr) \le \sum_{j=1}^{N} \mathscr{H}^s_\delta(E_j), \\
   \mathscr{H}^s\Bigl( \bigcup_{j=1}^{N} E_j \Bigr) \le \sum_{j=1}^{N} \mathscr{H}^s(E_j)
   \end{gathered}
   $$
   이다. 특히 $\mathscr{H}^s(F) = 0$인 $F \subseteq X$와 $E \subseteq X$에 대하여 $\mathscr{H}^s(E \cup F) = \mathscr{H}^s(E)$이다.
2. (덮개열의 족이 주어진 합집합)
   - (i) 함수 $U : \mathbb{N} \times \mathbb{N} \to \mathscr{P}(X)$가 있어, 모든 자연수 $j$에서 $i$번째 항이 $U(j, i)$인 집합열이 $E_j$의 $\delta$-덮개열이라 하자. 그러면 $m$번째 항이 $U(\kappa_1(m), \kappa_2(m))$인 집합열은 $\bigcup_{j=1}^{\infty} E_j$의 $\delta$-덮개열이고, 그 지름값의 합은 $\sum_{j=1}^{\infty} \sum_{i=1}^{\infty} \operatorname{dm}_s(U(j, i))$이다. 따라서
     $$
     \begin{aligned}
     &\mathscr{H}^s_\delta\Bigl( \bigcup_{j=1}^{\infty} E_j \Bigr) \\
     &\quad \le \sum_{j=1}^{\infty} \sum_{i=1}^{\infty} \operatorname{dm}_s(U(j, i))
     \end{aligned}
     $$
     이다.
   - (ii) (측도가 $0$일 충분조건) 자연수 $k$, $j$, $i$마다 $X$의 유계 부분집합 $U_{k,j,i}$를 짝짓는 함수가 있어, 모든 자연수 $k$, $j$에서 $E_j \subseteq \{x \in X : x \in U_{k,j,i}$인 자연수 $i$가 있다$\}$이고 $\sum_{i=1}^{\infty} \operatorname{dm}_s(U_{k,j,i}) \le (1/2)^k$이라 하자. 그러면 $\mathscr{H}^s\bigl( \bigcup_{j=1}^{\infty} E_j \bigr) = 0$이다.
3. (가산집합) $0 < s$이고 $E$가 $X$의 가산 부분집합이면 $\mathscr{H}^s(E) = 0$이다.
4. (떨어진 집합) $\eta$를 양의 실수라 하자.
   - (i) $A, B \subseteq X$이고 모든 $x \in A$와 $y \in B$에서 $\eta \le d(x, y)$이면, $\delta < \eta$일 때 $\mathscr{H}^s_\delta(A \cup B) = \mathscr{H}^s_\delta(A) + \mathscr{H}^s_\delta(B)$이고, $\mathscr{H}^s(A \cup B) = \mathscr{H}^s(A) + \mathscr{H}^s(B)$이다.
   - (ii) $N$이 $0$ 이상인 정수이고, $1 \le j < l \le N$인 모든 정수 $j$, $l$과 모든 $x \in E_j$, $y \in E_l$에서 $\eta \le d(x, y)$이면
     $$
     \mathscr{H}^s\Bigl( \bigcup_{j=1}^{N} E_j \Bigr) = \sum_{j=1}^{N} \mathscr{H}^s(E_j)
     $$
     이다.
:::

:::english
Metric spaces are as in the entry on metric spaces, and the $s$-diameter value $\operatorname{dm}_s$, $\delta$-covers, $\mathscr{H}^s_\delta$ and the Hausdorff measure $\mathscr{H}^s$ are as in the entry on Hausdorff measure. Finite sums $\sum_{j=1}^{N}$ and sums $\sum_{j=1}^{\infty}$ of sequences in $[0, \infty]$ are as in the entry on sums in $[0, \infty]$, and sequences of sets are as in the entry on sequences of sets. The functions $\kappa_1$, $\kappa_2$ are as in the entry on the bijection between $\mathbb{N} \times \mathbb{N}$ and $\mathbb{N}$, and countable sets are as in the entry on countably infinite sets. Below, $(X, d)$ is a metric space, $s$ is a real number $\ge 0$, $\delta$ is a positive real number, and $(E_j)$ is a sequence of subsets of $X$.

1. (Finite unions) If $N$ is an integer $\ge 0$, then
   $$
   \begin{gathered}
   \mathscr{H}^s_\delta\Bigl( \bigcup_{j=1}^{N} E_j \Bigr) \le \sum_{j=1}^{N} \mathscr{H}^s_\delta(E_j), \\
   \mathscr{H}^s\Bigl( \bigcup_{j=1}^{N} E_j \Bigr) \le \sum_{j=1}^{N} \mathscr{H}^s(E_j).
   \end{gathered}
   $$
   In particular, $\mathscr{H}^s(E \cup F) = \mathscr{H}^s(E)$ for $E \subseteq X$ and $F \subseteq X$ with $\mathscr{H}^s(F) = 0$.
2. (Unions with a given family of covers)
   - (i) Suppose there is a function $U : \mathbb{N} \times \mathbb{N} \to \mathscr{P}(X)$ such that, for every natural number $j$, the sequence with $i$th term $U(j, i)$ is a $\delta$-cover of $E_j$. Then the sequence with $m$th term $U(\kappa_1(m), \kappa_2(m))$ is a $\delta$-cover of $\bigcup_{j=1}^{\infty} E_j$, and its sum of diameter values is $\sum_{j=1}^{\infty} \sum_{i=1}^{\infty} \operatorname{dm}_s(U(j, i))$. Hence
     $$
     \begin{aligned}
     &\mathscr{H}^s_\delta\Bigl( \bigcup_{j=1}^{\infty} E_j \Bigr) \\
     &\quad \le \sum_{j=1}^{\infty} \sum_{i=1}^{\infty} \operatorname{dm}_s(U(j, i)).
     \end{aligned}
     $$
   - (ii) (A sufficient condition for measure $0$) Suppose there is a function assigning to all natural numbers $k$, $j$, $i$ a bounded subset $U_{k,j,i}$ of $X$ such that, for all natural numbers $k$ and $j$, every point of $E_j$ lies in $U_{k,j,i}$ for some natural number $i$, and $\sum_{i=1}^{\infty} \operatorname{dm}_s(U_{k,j,i}) \le (1/2)^k$. Then $\mathscr{H}^s\bigl( \bigcup_{j=1}^{\infty} E_j \bigr) = 0$.
3. (Countable sets) If $0 < s$ and $E$ is a countable subset of $X$, then $\mathscr{H}^s(E) = 0$.
4. (Separated sets) Let $\eta$ be a positive real number.
   - (i) If $A, B \subseteq X$ and $\eta \le d(x, y)$ for all $x \in A$ and $y \in B$, then $\mathscr{H}^s_\delta(A \cup B) = \mathscr{H}^s_\delta(A) + \mathscr{H}^s_\delta(B)$ whenever $\delta < \eta$, and $\mathscr{H}^s(A \cup B) = \mathscr{H}^s(A) + \mathscr{H}^s(B)$.
   - (ii) If $N$ is an integer $\ge 0$ and $\eta \le d(x, y)$ for all integers $j$, $l$ with $1 \le j < l \le N$ and all $x \in E_j$, $y \in E_l$, then
     $$
     \mathscr{H}^s\Bigl( \bigcup_{j=1}^{N} E_j \Bigr) = \sum_{j=1}^{N} \mathscr{H}^s(E_j).
     $$
:::

## 직관

두 집합을 저마다 덮는 덮개가 있으면 둘을 합친 것이 합집합의 덮개입니다. 그래서 합집합을 덮는 값은 따로 덮는 값의 합보다 클 수 없습니다((1)). 부등호가 되는 까닭은, 합집합에는 두 집합에 걸치는 집합으로 덮어 값을 아끼는 길이 더 있기 때문입니다.

(4)는 그 길이 막히는 경우입니다. 두 집합이 $\eta$만큼 떨어져 있고 덮는 집합의 지름이 $\eta$보다 작으면, 덮는 집합 하나가 양쪽에 걸칠 수 없습니다. 덮개는 $A$를 만나는 것과 $B$를 만나는 것으로 저절로 갈라지고, 값도 갈라집니다. 눈금을 끝없이 줄이는 정의가 여기서 일을 합니다. 아무리 가까워도 양의 거리만큼 떨어져 있으면 언젠가 눈금이 그보다 작아집니다.

끝없이 많은 집합을 합칠 때는 집합마다 덮개가 하나씩 손에 있어야 합니다. (2)는 그 덮개들이 함수 하나로 한꺼번에 주어져 있다고 가정합니다. 덮개가 식으로 적혀 있으면 이 가정은 그대로 성립합니다.

## 증명

:::idea
(2)의 (i)은 덮개열들을 짝짓기 함수로 한 줄로 늘어놓은 것이고, (1)은 그 특별한 경우이다. (4)는 지름이 $\eta$보다 작은 집합이 $A$와 $B$를 함께 만날 수 없다는 것이다.
:::

:::hint
(2)의 (i)에서 늘어놓은 열의 지름값의 합은 [[nonnegative-double-series|0 이상인 이중급수]]의 (2)로 셈한다.
:::

:::hint
(4)의 (i)에서 $A \cup B$의 $\delta$-덮개열 $(U_i)$가 주어지면, $A$와 만나지 않는 항을 $\emptyset$으로 바꾼 열과 $B$와 만나지 않는 항을 $\emptyset$으로 바꾼 열을 생각한다.
:::

:::proof
"측도 (n)"은 [[hausdorff-measure]]의 번호, "확장 (n)"은 [[extended-nonnegative-reals]]의 번호, "합 (n)"은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 번호이다. (2)를 먼저 보인다.

**(2).** (i) $U(\kappa_1(m), \kappa_2(m))$을 $W_m$으로 쓴다. 모든 $W_m$은 유계이고 공집합이 아니면 지름이 $\delta$ 이하이다. $x \in E_j$이면 $x \in U(j, i)$인 자연수 $i$가 있고, $m = \pi(j, i)$로 두면 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 (1)에 의해 $W_m = U(j, i)$이므로 $x \in W_m$이다. 따라서 $(W_m)$은 $\bigcup_{j=1}^{\infty} E_j$의 $\delta$-덮개열이다. 이중첨수 원소열 $a_{j,i} = \operatorname{dm}_s(U(j, i))$에 [[nonnegative-double-series|0 이상인 이중급수]]의 (2)를 쓰면 $\sum_{m=1}^{\infty} \operatorname{dm}_s(W_m) = \sum_{j=1}^{\infty} \sum_{i=1}^{\infty} a_{j,i}$이고, $\mathscr{H}^s_\delta$는 하한이므로 부등식이 성립한다.

(ii) $\varepsilon$을 양의 실수라 하고 $(1/2)^p < \varepsilon$인 자연수 $p$를 잡는다. 자연수 $m$에 대하여 $j = \kappa_1(m)$, $i = \kappa_2(m)$으로 두고 $W_m = U_{p+j,j,i}$로 정한다. 위와 같이 $(W_m)$은 $\bigcup_{j=1}^{\infty} E_j$를 덮고 모든 항이 유계이며, [[nonnegative-double-series|0 이상인 이중급수]]의 (2)와 합 (5)에 의해
$$
\begin{aligned}
&\sum_{m=1}^{\infty} \operatorname{dm}_s(W_m) \\
&\quad = \sum_{j=1}^{\infty} \sum_{i=1}^{\infty} \operatorname{dm}_s(U_{p+j,j,i}) \\
&\quad \le \sum_{j=1}^{\infty} (1/2)^{p+j} \\
&\quad = (1/2)^p < \varepsilon
\end{aligned}
$$
이다. 마지막 등식은 [[geometric-series]]의 2와 합 (3)의 (i)에 의한 것이다. $\varepsilon$이 임의이므로 측도 (7)에 의해 $\mathscr{H}^s\bigl( \bigcup_{j=1}^{\infty} E_j \bigr) = 0$이다.

**(1).** 두 집합 $E$, $F$에서 $\mathscr{H}^s_\delta(E \cup F) \le \mathscr{H}^s_\delta(E) + \mathscr{H}^s_\delta(F)$임을 먼저 보인다. 오른쪽이 $\infty$이면 분명하다. 두 값이 실수라 하고 $\varepsilon$을 양의 실수라 하자. 지름값의 합이 각각 $\mathscr{H}^s_\delta(E) + \varepsilon/2$, $\mathscr{H}^s_\delta(F) + \varepsilon/2$보다 작은 $E$의 $\delta$-덮개열 $(U_i)$와 $F$의 $\delta$-덮개열 $(V_i)$가 있다. $U(1, i) = U_i$, $U(2, i) = V_i$로 두고 $3 \le j$이면 $U(j, i) = \emptyset$으로 두어 $E$, $F$, $\emptyset, \emptyset, \dots$에 (2)의 (i)을 쓰면, 합 (4)에 의해 $\mathscr{H}^s_\delta(E \cup F) \le \mathscr{H}^s_\delta(E) + \mathscr{H}^s_\delta(F) + \varepsilon$이다. $\varepsilon$이 임의이므로 부등식이 성립한다.

$N$에 대한 귀납법을 쓴다. $N = 0$이면 측도 (3)에 의해 양쪽이 $0$이다. $N$에서 성립하면 [[sequence-of-sets|집합열]]의 (3)과 위의 두 집합의 경우, 합 (1)의 (i)에 의해 $N + 1$에서도 성립한다. $\mathscr{H}^s$에 대해서는, 모든 $\delta$에서
$$
\begin{aligned}
\mathscr{H}^s_\delta\Bigl( \bigcup_{j=1}^{N} E_j \Bigr) &\le \sum_{j=1}^{N} \mathscr{H}^s_\delta(E_j) \\
&\le \sum_{j=1}^{N} \mathscr{H}^s(E_j)
\end{aligned}
$$
이므로(합 (1)의 (iii)) 상한을 잡으면 된다. $\mathscr{H}^s(F) = 0$이면 측도 (3)과 방금 보인 것에 의해 $\mathscr{H}^s(E) \le \mathscr{H}^s(E \cup F) \le \mathscr{H}^s(E) + 0$이다.

**(3).** $E = \emptyset$이면 측도 (3)에 의한다. $E \ne \emptyset$이면 [[rationals-are-countable|유리수의 가산성]]의 (2)에 의해 전사 $e : \mathbb{N} \to E$가 있다. $i$번째 항이 $\{e(i)\}$인 집합열은 $E$를 덮고 모든 항이 유계이며, $0 < s$이므로 측도 (1)의 (i)에 의해 지름값의 합이 $0$이다. 측도 (7)에 의해 $\mathscr{H}^s(E) = 0$이다.

**(4).** (i) $\delta < \eta$라 하고 $(U_i)$를 $A \cup B$의 $\delta$-덮개열이라 하자. $U_i \cap A \ne \emptyset$이면 $V_i = U_i$, 아니면 $V_i = \emptyset$으로 두고, $U_i \cap B \ne \emptyset$이면 $W_i = U_i$, 아니면 $W_i = \emptyset$으로 둔다. $(V_i)$는 $A$의, $(W_i)$는 $B$의 $\delta$-덮개열이다. $U_i$가 $x \in A$와 $y \in B$를 함께 원소로 가지면 [[diameter]]의 (2)의 (ii)에 의해 $\eta \le d(x, y) \le \operatorname{diam} U_i \le \delta < \eta$가 되어 어긋나므로, $V_i$와 $W_i$ 가운데 적어도 하나는 $\emptyset$이다. 따라서 모든 $i$에서 $\operatorname{dm}_s(V_i) + \operatorname{dm}_s(W_i) \le \operatorname{dm}_s(U_i)$이고, 합 (5)에 의해
$$
\begin{aligned}
&\mathscr{H}^s_\delta(A) + \mathscr{H}^s_\delta(B) \\
&\quad \le \sum_{i=1}^{\infty} \operatorname{dm}_s(V_i) + \sum_{i=1}^{\infty} \operatorname{dm}_s(W_i) \\
&\quad \le \sum_{i=1}^{\infty} \operatorname{dm}_s(U_i)
\end{aligned}
$$
이다. 하한을 잡으면 $\mathscr{H}^s_\delta(A) + \mathscr{H}^s_\delta(B) \le \mathscr{H}^s_\delta(A \cup B)$이고, 반대 부등식은 (1)이다.

$(1/2)^p < \eta$인 자연수 $p$를 잡으면, $p$ 이상인 모든 자연수 $k$에서 $\delta = (1/2)^k$에 대한 등식이 성립한다. 측도 (2)의 (ii)와 확장 (7)의 (v)(첨자열 $k_l = p + l$)에 의해 $l$번째 항이 $\mathscr{H}^s_{(1/2)^{p+l}}(\cdot)$인 단조증가열의 극한은 $\mathscr{H}^s(\cdot)$이고, 확장 (7)의 (iv)에 의해 $\mathscr{H}^s(A \cup B) = \mathscr{H}^s(A) + \mathscr{H}^s(B)$이다.

(ii) $N$에 대한 귀납법을 쓴다. $N = 0$이면 양쪽이 $0$이다. $N + 1$에서 가정이 성립하면 $A = \bigcup_{j=1}^{N} E_j$와 $B = E_{N+1}$은 (i)의 가정을 만족하므로, (i)과 귀납 가정, 합 (1)의 (i)에 의해 $N + 1$에서도 성립한다.
:::

## 예시와 반례

:::example[$\{0\}$과 $1/n$들의 집합]
$\mathbb{R}$에서 $E = \{0\} \cup \{1/n : n \in \mathbb{N}\}$은 가산이므로 (3)에 의해 $0 < s$인 모든 $s$에서 $\mathscr{H}^s(E) = 0$입니다. $E$는 무한집합이므로 [[hausdorff-measure]]의 (5)에 의해 $\mathscr{H}^0(E) = \infty$입니다. 지수가 $0$에서 조금만 커져도 값이 $\infty$에서 $0$으로 떨어집니다.
:::

:::counterexample[양의 지수를 뺀 가산집합의 진술]
(3)에서 $0 < s$라는 가정을 빼면 진술이 거짓입니다. $s = 0$이면 한 점 집합도 $\mathscr{H}^0(\{x\}) = 1$이고, $\mathbb{N} \subseteq \mathbb{R}$은 가산이지만 $\mathscr{H}^0(\mathbb{N}) = \infty$입니다([[hausdorff-measure]]의 (5)).
:::

:::counterexample[겹치는 두 집합에서 등호가 깨지는 경우]
(4)의 (i)에서 떨어져 있다는 가정을 빼면 등호가 성립하지 않을 수 있습니다. $\mathbb{R}$에서 $A = B = \{0\}$이면 $\mathscr{H}^0(A \cup B) = 1$이고 $\mathscr{H}^0(A) + \mathscr{H}^0(B) = 2$입니다.
:::

## 확인 질문

:::check[$\mathscr{H}^s(E) = 2$이고 $\mathscr{H}^s(F) = 0$이면 $\mathscr{H}^s(E - F)$는 얼마인가?]
$2$입니다. $E \subseteq (E - F) \cup F$이므로 [[hausdorff-measure]]의 (3)과 (1)에 의해 $2 = \mathscr{H}^s(E) \le \mathscr{H}^s(E - F) + 0$입니다. $E - F \subseteq E$이므로 $\mathscr{H}^s(E - F) \le 2$이기도 합니다.
:::

:::check[(4)의 (i)의 증명에서 $\delta < \eta$ 대신 $\delta = \eta$를 쓰면 어디가 막히는가?]
지름이 정확히 $\eta$인 집합이 $A$의 점과 $B$의 점을 함께 가질 수 있어, $V_i$와 $W_i$ 가운데 하나가 공집합이라는 말이 깨질 수 있습니다. 실제로 $\mathbb{R}$에서 $A = \{0\}$, $B = \{1\}$, $\eta = \delta = 1$이면 $\{0, 1\}$ 하나로 덮을 수 있어 $\mathscr{H}^0_1(A \cup B) = 1$이고, 이것은 $\mathscr{H}^0_1(A) + \mathscr{H}^0_1(B) = 2$보다 작습니다.
:::
