---
title: 밀도 0 보조정리
title_en: Zero Density Lemma
aliases: [밀도가 0인 집합, 쿠프만–폰 노이만 보조정리, 평균의 수렴과 밀도, zero density, Koopman–von Neumann lemma]
kind: lemma
field: real-analysis
msc: ["40A05", "37A25", "11B05"]
level: undergrad
summary: 값이 0 이상이고 유계인 수열의 평균이 0 으로 가는 것은, 밀도가 0 인 번호의 집합을 빼면 수열 자신이 0 으로 가는 것과 같다. 제곱의 평균으로 바꾸어도 같고, 0 이 아닌 수로 가는 경우와 번호가 0 부터 시작하는 경우도 다룬다.
requires: [sequence, limit-of-sequence, limit-is-unique, limit-of-sum-and-product, squeeze-lemma, comparison-with-null-sequence, basic-limits, convergent-sequence-is-bounded, finite-sum-of-reals, linearity-and-order-of-finite-sums, splitting-and-shifting-finite-sums, series-indexed-from-zero, sum-over-a-finite-set, finite-set, number-of-elements-is-unique, subset-of-finite-set, well-ordering-principle, absolute-value, archimedean-property, square-root-exists, order-properties-of-reals]
proof: full
sources:
  - ref: afp-ergodic-theory
    loc: "Asymptotic_Density.thy, upper_asymptotic_density_union :110, upper_asymptotic_density_finite :198, upper_asymptotic_density_shift :238, upper_asymptotic_density_zero_Union :450, cesaro_imp_density_one :723, density_one_imp_cesaro :795"
    checked: original
    note: "출처는 번호가 0 부터이고, 밀도가 0 인 집합 대신 하밀도가 1 인 여집합으로 적는다. :723 은 값이 0 이상인 수열의 평균이 0 으로 가면 그런 집합 위에서 수열이 0 으로 간다는 것이고 유계를 가정하지 않는다. :795 는 그 역이고 유계를 가정한다. 둘을 합친 것이 (2)의 (a)와 (c)이다. (a)에서 (d)로 가는 어림과, (c)에서 (a)로 가는 증명에서 번호를 셋으로 나누는 것은 출처의 증명과 같다. (d)에서 (c)로 가는 것은 출처의 :450 과 같은 내용이다. :450 은 밀도가 0 인 집합열마다 밀도가 0 인 집합 하나가 있어, 집합열의 집합이 저마다 어느 번호부터는 그 안에 든다는 것이다. 이 항목은 집합을 하나로 정하기 위해 가장 작은 번호와 가장 큰 번호를 쓴다. :110, :198, :238 은 상밀도에 관한 합집합의 어림, 유한집합의 상밀도가 0 이라는 것, 세는 구간의 양 끝을 정해진 만큼 옮겨도 상밀도가 같다는 것이고, 차례로 (1)의 (ii), (i), (iii)과 이어진다."
  - ref: shi-ergodic-theory-notes
    loc: "Week 5, Lemma 5.2 (p.10)"
    checked: original
    note: "0 ≤ a_n ≤ R 인 수열에서 (2)의 (a)와 (c)가 같다는 것을 증명 없이 적는다. 수열의 번호는 1 부터인데 평균의 번호는 0 부터로 적혀 있다. 이 항목의 (5)가 두 번호 매기기의 차이를 다룬다."
  - ref: ryzhikov-ergodic-transformations
    loc: "Theorem 4.1 의 증명 가운데 3→4 (pp.14–15)"
    checked: original
    note: "출처는 c_i 의 평균이 c 로, c_i² 의 평균이 c² 으로 가면 (c_i − c)² 의 평균이 0 으로 가고, 유계이므로 |c_i − c| 의 평균도 0 으로 간다고 적는다. (3)의 (c)에서 (b)를 거쳐 (a)로 가는 길이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수열과 수렴, 기호 $\lim_{n \to \infty}$는 [[sequence|수열]], [[limit-of-sequence|수열의 극한]], [[limit-is-unique|극한의 유일성]]의 것이다. 합의 기호는 [[finite-sum-of-reals|실수의 유한 합]], 번호가 $0$부터인 수열과 합은 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 것이고, 유한집합의 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. $\mathbb{N}$의 부분집합 $J$와 자연수 $n$에 대하여 $J \cap \{1, \dots, n\}$은 유한집합이다.

**밀도가 0인 집합.** $\mathbb{N}$의 부분집합 $J$의 **밀도가 $0$이다**(has density zero)라는 것은
$$
\lim_{n \to \infty} \frac{|J \cap \{1, \dots, n\}|}{n} = 0
$$
이라는 뜻이다. 다른 값의 밀도는 이 항목에서 정하지 않는다.

**집합 밖에서의 수렴.** $(x_n)$이 실수열이고 $L$이 실수, $J \subseteq \mathbb{N}$일 때, $(x_n)$이 **$J$ 밖에서 $L$로 수렴한다**는 것은 양의 실수 $\varepsilon$마다 자연수 $N$이 있어 $n \ge N$이고 $n \notin J$인 모든 자연수 $n$에서 $|x_n - L| \le \varepsilon$이라는 뜻이다. $J = \emptyset$이면 보통의 수렴이다.

다음이 성립한다.

1. (밀도가 0인 집합의 계산) $J, J' \subseteq \mathbb{N}$의 밀도가 $0$이라 하자.
   - (i) $\mathbb{N}$의 유한 부분집합과 $J$의 부분집합의 밀도는 $0$이다.
   - (ii) $J \cup J'$의 밀도는 $0$이다.
   - (iii) $\{n + 1 : n \in J\}$와 $\{n \in \mathbb{N} : n + 1 \in J\}$의 밀도는 $0$이다.
   - (iv) 모든 자연수 $N$에 대하여 $n \ge N$이고 $n \notin J$인 자연수 $n$이 있다.
2. (밀도 0 보조정리) $R \ge 0$이 실수이고 모든 자연수 $n$에서 $0 \le a_n \le R$인 수열 $(a_n)$에 대하여 다음은 서로 같은 말이다.
   - (a) $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^{n} a_k = 0$이다.
   - (b) $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^{n} a_k^2 = 0$이다.
   - (c) 밀도가 $0$인 $J \subseteq \mathbb{N}$이 있어 $(a_n)$이 $J$ 밖에서 $0$으로 수렴한다.
   - (d) 모든 양의 실수 $\varepsilon$에서 $\{n \in \mathbb{N} : a_n > \varepsilon\}$의 밀도가 $0$이다.
3. (한 수로 다가가는 경우) $(x_n)$이 유계인 실수열이고 $L$이 실수라 하자. 다음은 서로 같은 말이다.
   - (a) $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^{n} |x_k - L| = 0$이다.
   - (b) $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^{n} (x_k - L)^2 = 0$이다.
   - (c) $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^{n} x_k = L$이고 $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^{n} x_k^2 = L^2$이다.
   - (d) 밀도가 $0$인 $J \subseteq \mathbb{N}$이 있어 $(x_n)$이 $J$ 밖에서 $L$로 수렴한다.
4. (수렴하는 수열의 평균) 실수열 $(x_n)$이 $L$로 수렴하면 (3)의 네 조건이 모두 성립한다. 특히 $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^{n} x_k = L$이다.
5. (번호가 0부터인 평균) $(x_n)_{n \ge 0}$이 $0$부터 번호가 붙은 실수열이고, $0$ 이상인 모든 정수 $n$에서 $|x_n| \le R$이라 하자. 모든 자연수 $n$에서
   $$
   \biggl| \frac{1}{n} \sum_{k=0}^{n-1} x_k - \frac{1}{n} \sum_{k=1}^{n} x_k \biggr| \le \frac{2R}{n}
   $$
   이다. 따라서 이 두 평균은 하나가 수렴하면 다른 하나도 같은 수로 수렴한다. 그래서 $0$부터 번호가 붙은 유계인 수열에서는 (2)–(4)의 평균을 모두 $\frac{1}{n} \sum_{k=0}^{n-1}$로 바꾸어도 된다.
:::

:::english
Sequences, convergence and the symbol $\lim_{n \to \infty}$, finite sums, sequences and sums indexed from $0$, and the number of elements $|A|$ of a finite set are as in the corresponding entries. For a subset $J$ of $\mathbb{N}$ and a natural number $n$, the set $J \cap \{1, \dots, n\}$ is finite.

**Sets of density zero.** A subset $J$ of $\mathbb{N}$ **has density zero** if
$$
\lim_{n \to \infty} \frac{|J \cap \{1, \dots, n\}|}{n} = 0 .
$$
We do not define density with other values in this entry.

**Convergence outside a set.** For a real sequence $(x_n)$, a real number $L$ and $J \subseteq \mathbb{N}$, we say that $(x_n)$ **converges to $L$ outside $J$** if for every positive real number $\varepsilon$ there is a natural number $N$ such that $|x_n - L| \le \varepsilon$ for all natural numbers $n \ge N$ with $n \notin J$. If $J = \emptyset$, this is ordinary convergence.

Then the following hold.

1. (Computing with sets of density zero) Let $J, J' \subseteq \mathbb{N}$ have density zero.
   - (i) Finite subsets of $\mathbb{N}$ and subsets of $J$ have density zero.
   - (ii) $J \cup J'$ has density zero.
   - (iii) $\{n + 1 : n \in J\}$ and $\{n \in \mathbb{N} : n + 1 \in J\}$ have density zero.
   - (iv) For every natural number $N$ there is a natural number $n \ge N$ with $n \notin J$.
2. (Zero density lemma) Let $R \ge 0$ be a real number and let $(a_n)$ be a sequence with $0 \le a_n \le R$ for every natural number $n$. The following are equivalent.
   - (a) $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^{n} a_k = 0$.
   - (b) $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^{n} a_k^2 = 0$.
   - (c) There is $J \subseteq \mathbb{N}$ of density zero such that $(a_n)$ converges to $0$ outside $J$.
   - (d) For every positive real number $\varepsilon$, the set $\{n \in \mathbb{N} : a_n > \varepsilon\}$ has density zero.
3. (Approaching a number) Let $(x_n)$ be a bounded real sequence and $L$ a real number. The following are equivalent.
   - (a) $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^{n} |x_k - L| = 0$.
   - (b) $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^{n} (x_k - L)^2 = 0$.
   - (c) $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^{n} x_k = L$ and $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^{n} x_k^2 = L^2$.
   - (d) There is $J \subseteq \mathbb{N}$ of density zero such that $(x_n)$ converges to $L$ outside $J$.
4. (Averages of a convergent sequence) If a real sequence $(x_n)$ converges to $L$, then all four conditions in (3) hold. In particular $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^{n} x_k = L$.
5. (Averages indexed from $0$) Let $(x_n)_{n \ge 0}$ be a real sequence indexed from $0$ with $|x_n| \le R$ for every integer $n \ge 0$. For every natural number $n$
   $$
   \biggl| \frac{1}{n} \sum_{k=0}^{n-1} x_k - \frac{1}{n} \sum_{k=1}^{n} x_k \biggr| \le \frac{2R}{n} .
   $$
   Hence if one of these two averages converges, so does the other, to the same number. So for a bounded sequence indexed from $0$ all the averages in (2)–(4) may be replaced by $\frac{1}{n} \sum_{k=0}^{n-1}$.
:::

## 직관

$0$ 이상인 수들의 평균이 작다는 것은 큰 값이 드물다는 뜻입니다. 큰 값이 자주 나오면 음수로 지워 줄 항이 없으므로 평균이 작아질 수 없습니다. 거꾸로 값이 $R$을 넘지 못하면, 드물게 나오는 큰 값은 평균에 거의 영향을 주지 못합니다. (2)의 (a)와 (d)가 이 두 관찰입니다.

(c)는 더 강해 보입니다. 기준 $\varepsilon$마다 예외 집합이 따로 있는 것이 아니라, 예외 집합 하나가 모든 기준에 통해야 하기 때문입니다. 이것은 기준을 천천히 바꾸어 얻습니다. 처음에는 $1$보다 큰 값만 예외로 치다가, 충분히 뒤로 간 다음부터는 $\frac{1}{2}$보다 큰 값을, 더 뒤에서는 $\frac{1}{3}$보다 큰 값을 예외로 칩니다. 기준을 바꾸는 때를 충분히 늦추면 예외의 비율은 계속 작게 남습니다.

이 보조정리 덕분에 "평균에서 $0$으로 간다"는 말을 "거의 모든 번호에서 $0$으로 간다"로 읽을 수 있고, 제곱과 절댓값 가운데 계산하기 쉬운 쪽을 고를 수 있습니다.

## 증명

:::idea
(2)는 (a)⇒(d)⇒(c)⇒(a)의 순서로 돌고, (a)와 (b)는 $a_k^2 \le R a_k$와 $a_k \le \varepsilon + \frac{1}{\varepsilon} a_k^2$으로 오간다. (d)⇒(c)에서는 번호 $n$마다 그때 쓸 기준 $\frac{1}{m(n)}$을 가장 큰 번호로 정한다. (3)은 $a_n = |x_n - L|$에 (2)를 쓰고 제곱을 전개한다.
:::

:::hint
(a)⇒(d): $a_k > \varepsilon$인 $k \le n$의 개수에 $\varepsilon$을 곱한 수는 $\sum_{k=1}^{n} a_k$ 이하이다.
:::

:::hint
(d)⇒(c): $J_m = \{n : a_n > \frac{1}{m}\}$으로 두고, 모든 $n \ge l$에서 $m\,|J_m \cap \{1, \dots, n\}| \le n$인 가장 작은 $l$을 생각하라. $J_m$은 $m$이 커지면 커진다.
:::

:::hint
(c)⇒(a): $1 \le k \le n$인 번호를 $N$보다 작은 것, $J$에 드는 것, 나머지로 나누어 어림하라.
:::

:::proof
$\mathbb{N}$의 부분집합 $J$와 자연수 $n$에 대하여 $J(n) = |J \cap \{1, \dots, n\}|$으로 쓴다. 유한집합의 부분집합은 유한집합이고 원소의 개수는 더 많지 않다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). 유한집합 $A$, $B$에서 $|A \cup B| \le |A| + |B|$이다. $A \cup B$는 서로소인 $A$와 $B - A$의 합집합이기 때문이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)).

**(1).** (i) $F$가 유한집합이면 $\frac{F(n)}{n} \le \frac{|F|}{n}$이고 오른쪽은 $0$으로 수렴한다. $E \subseteq J$이면 $0 \le E(n) \le J(n)$이다. 두 경우 모두 [[squeeze-lemma|조임 정리]]의 (1)을 쓴다.

(ii) $(J \cup J')(n) \le J(n) + J'(n)$이다.

(iii) $\{k + 1 : k \in J\}$의 $n$ 이하인 원소는 $k \le n - 1$인 $k \in J$에서 하나씩 나오므로 그 개수는 $J(n)$ 이하이다. $E = \{k \in \mathbb{N} : k + 1 \in J\}$이면 $k \in E$, $k \le n$에 $k + 1 \in J$, $k + 1 \le n + 1$이 하나씩 대응하므로 $E(n) \le J(n + 1) \le J(n) + 1$이다. 따라서 $\frac{E(n)}{n} \le \frac{J(n)}{n} + \frac{1}{n}$이다.

(iv) $N$ 이상인 모든 자연수가 $J$에 든다고 하자. $n \ge 2N$이면 $J(n) \ge n - N + 1 > \frac{n}{2}$이므로 $\frac{J(n)}{n}$은 $0$으로 수렴하지 않는다. 이것은 $J$의 밀도가 $0$이라는 것과 어긋난다.

**(2).** $A_n = \frac{1}{n} \sum_{k=1}^{n} a_k$, $B_n = \frac{1}{n} \sum_{k=1}^{n} a_k^2$으로 쓴다.

*(a)이면 (b).* $0 \le a_k^2 \le R a_k$이므로 $0 \le B_n \le R A_n$이다.

*(b)이면 (a).* $\varepsilon > 0$이라 하자. $a_k \le \varepsilon$이거나 $a_k \le \frac{1}{\varepsilon} a_k^2$이므로 언제나 $a_k \le \varepsilon + \frac{1}{\varepsilon} a_k^2$이고, $0 \le A_n \le \varepsilon + \frac{1}{\varepsilon} B_n$이다. $\varepsilon$을 고정하면 $\frac{1}{\varepsilon} B_n$은 $0$으로 수렴하므로 충분히 큰 모든 $n$에서 $A_n \le 2\varepsilon$이다.

*(a)이면 (d).* $\varepsilon > 0$이고 $E = \{k : a_k > \varepsilon\}$이라 하자. $a_k \ge 0$이므로 $\sum_{k=1}^{n} a_k$는 $E \cap \{1, \dots, n\}$ 위의 합 이상이고(유한집합 위의 합의 (5)의 (iii)), 그 합은 $\varepsilon E(n)$ 이상이다. 따라서 $0 \le \frac{E(n)}{n} \le \frac{1}{\varepsilon} A_n$이다.

*(d)이면 (c).* 자연수 $m$마다 $J_m = \{n \in \mathbb{N} : a_n > \frac{1}{m}\}$으로 두자. $J_m \subseteq J_{m+1}$이다. $J_m$의 밀도가 $0$이므로, $n \ge l$인 모든 자연수 $n$에서 $m\,J_m(n) \le n$인 자연수 $l$이 있다. 그런 $l$ 가운데 가장 작은 것을 $L_m$이라 하자([[well-ordering-principle|정렬 원리]]). $n \ge L_{m+1}$이면 $m\,J_m(n) \le (m + 1)\,J_{m+1}(n) \le n$이므로 $L_m \le L_{m+1}$이다. $l_m = L_m + m$으로 두면 $l_m < l_{m+1}$이고 $l_m > m$이다.

$n \ge l_1$인 자연수 $n$에 대하여 $l_m \le n$인 자연수 $m$은 있고($m = 1$), 모두 $n$보다 작다. 그 가운데 가장 큰 것을 $m(n)$이라 하자(정렬 원리의 (나)). $n \le n'$이면 $m(n) \le m(n')$이고, $n \ge l_p$이면 $m(n) \ge p$이다. 이제
$$
J = \Bigl\{n \in \mathbb{N} : n \ge l_1,\ a_n > \frac{1}{m(n)}\Bigr\}
$$
로 둔다.

$J$의 밀도는 $0$이다. $n \ge l_1$이고 $k \in J$, $k \le n$이면 $a_k > \frac{1}{m(k)} \ge \frac{1}{m(n)}$이므로 $k \in J_{m(n)}$이다. $n \ge l_{m(n)} \ge L_{m(n)}$이므로
$$
J(n) \le J_{m(n)}(n) \le \frac{n}{m(n)}
$$
이다. 자연수 $p$마다 $n \ge l_p$이면 $\frac{J(n)}{n} \le \frac{1}{p}$이므로 $\frac{J(n)}{n}$은 $0$으로 수렴한다.

$(a_n)$은 $J$ 밖에서 $0$으로 수렴한다. $\varepsilon > 0$에 대하여 $\frac{1}{p} \le \varepsilon$인 자연수 $p$를 잡으면, $n \ge l_p$이고 $n \notin J$인 모든 $n$에서 $0 \le a_n \le \frac{1}{m(n)} \le \frac{1}{p} \le \varepsilon$이다.

*(c)이면 (a).* $\varepsilon > 0$이라 하고, $n \ge N$이고 $n \notin J$이면 $a_n \le \varepsilon$인 자연수 $N$을 잡자. $1 \le k \le n$인 번호 $k$에서 $k < N$이거나 $k \in J$이면 $a_k \le R$이고, 나머지에서는 $a_k \le \varepsilon$이다. 앞의 종류는 많아야 $N + J(n)$개이고 뒤의 종류는 많아야 $n$개이므로
$$
0 \le A_n \le \varepsilon + \frac{RN}{n} + R \cdot \frac{J(n)}{n}
$$
이다. 뒤의 두 항은 $0$으로 수렴하므로 충분히 큰 모든 $n$에서 $A_n \le 3\varepsilon$이다.

**(3).** 모든 $n$에서 $|x_n| \le R$이라 하고 $a_n = |x_n - L|$로 두면 $0 \le a_n \le R + |L|$이다. $a_n^2 = (x_n - L)^2$이고, "$(a_n)$이 $J$ 밖에서 $0$으로 수렴한다"는 "$(x_n)$이 $J$ 밖에서 $L$로 수렴한다"와 같은 말이다. 따라서 (2)에 의해 (a), (b), (d)는 서로 같은 말이다.

(a)이면 (c)이다. $\bigl|\frac{1}{n} \sum_{k=1}^{n} x_k - L\bigr| = \bigl|\frac{1}{n} \sum_{k=1}^{n} (x_k - L)\bigr| \le \frac{1}{n} \sum_{k=1}^{n} |x_k - L|$이다. 또 $|x_k^2 - L^2| = |x_k - L|\,|x_k + L| \le (R + |L|)\,|x_k - L|$이므로 제곱의 평균과 $L^2$의 차도 같은 방법으로 $0$으로 수렴한다.

(c)이면 (b)이다. $(x_k - L)^2 = x_k^2 - 2L x_k + L^2$의 평균을 내면
$$
\begin{aligned}
&\frac{1}{n} \sum_{k=1}^{n} (x_k - L)^2 \\
&\quad = \frac{1}{n} \sum_{k=1}^{n} x_k^2 - 2L \cdot \frac{1}{n} \sum_{k=1}^{n} x_k + L^2
\end{aligned}
$$
이고, 오른쪽은 $L^2 - 2L^2 + L^2 = 0$으로 수렴한다([[limit-of-sum-and-product|극한의 연산]]의 (1), (5)).

**(4).** 수렴하는 수열은 유계이고([[convergent-sequence-is-bounded|수렴하는 수열은 유계]]의 (2)) $J = \emptyset$으로 (3)의 (d)가 성립한다.

**(5).** 두 합에 함께 들어 있는 항은 $1 \le k \le n - 1$의 항이므로 $\sum_{k=0}^{n-1} x_k - \sum_{k=1}^{n} x_k = x_0 - x_n$이고, 그 절댓값은 $2R$ 이하이다. 따라서 두 평균의 차는 $0$으로 수렴한다. (2)–(4)의 평균은 $x_k$, $x_k^2$, $|x_k - L|$, $(x_k - L)^2$과 같은 유계인 수열의 평균이므로 저마다 이 사실을 쓴다. $(x_n)_{n \ge 0}$이 수렴하면 유계이다.
:::

## 예시와 반례

:::example[제곱수에서만 1인 수열]
$n$이 어떤 자연수의 제곱이면 $a_n = 1$, 아니면 $a_n = 0$이라 합시다. $n$ 이하인 제곱수는 $\sqrt{n}$개 이하이므로 제곱수의 집합의 밀도는 $0$이고, 평균도 $\frac{1}{\sqrt{n}}$ 이하여서 $0$으로 갑니다. 그러나 $a_n = 1$인 $n$이 얼마든지 크게 있으므로 $(a_n)$ 자신은 $0$으로 수렴하지 않습니다. 평균의 수렴이 보통의 수렴보다 약하다는 것과, 그 차이가 밀도가 $0$인 집합만큼이라는 것을 함께 보여 줍니다.
:::

:::counterexample[유계가 아닌 수열]
$a_n$을 $n = j^2$이면 $\sqrt{j}$, 제곱수가 아니면 $0$으로 정합시다. $m^2 \le n < (m + 1)^2$이면 $\sum_{k=1}^{n} a_k = \sum_{j=1}^{m} \sqrt{j} \le m\sqrt{m}$이므로 평균은 $\frac{1}{\sqrt{m}}$ 이하이고 $0$으로 갑니다. 그러나 $n = m^2$에서 제곱의 평균은
$$
\frac{1}{m^2} \sum_{j=1}^{m} j = \frac{m + 1}{2m} > \frac{1}{2}
$$
입니다. (2)의 (a)는 성립하고 (b)는 성립하지 않습니다. 수열 $(a_n^2)$으로 바꾸어 보면, 이것은 제곱수의 집합 밖에서 값이 $0$이므로 (c)를 만족하지만 (a)를 만족하지 않습니다. 드물게 나오는 값이라도 얼마든지 커질 수 있으면 평균을 흔듭니다.
:::

:::counterexample[평균만 수렴하는 수열]
$x_n = (-1)^n$의 평균은 $0$으로 갑니다. 그러나 모든 $n$에서 $|x_n| = 1$이므로, 밀도가 $0$인 어떤 집합을 빼도 $0$으로 수렴하지 않습니다. (1)의 (iv)에 의해 그런 집합 밖에는 얼마든지 큰 번호가 남기 때문입니다. (3)의 (c)에 제곱의 평균에 관한 조건이 함께 있는 까닭입니다. 이 수열의 제곱의 평균은 늘 $1$이고 $0^2$으로 가지 않습니다.
:::

## 확인 질문

:::check[밀도가 $0$인 집합 $J_1, J_2, \dots$의 합집합의 밀도도 $0$인가?]
집합이 유한 개이면 (1)의 (ii)를 되풀이해 그렇습니다. 끝없이 많으면 그렇지 않을 수 있습니다. $J_m = \{m\}$은 원소가 하나여서 밀도가 $0$이지만 합집합은 $\mathbb{N}$이고, $\frac{|\mathbb{N} \cap \{1, \dots, n\}|}{n} = 1$입니다. (d)에서 (c)로 가는 증명이 $J_1, J_2, \dots$를 통째로 합치지 않고 기준을 바꾸는 때를 늦춘 까닭이 여기에 있습니다.
:::

:::check[짝수의 집합의 밀도는 $0$인가?]
아닙니다. $n$ 이하인 짝수의 개수는 $\frac{n-1}{2}$ 이상이므로 그 비율은 $\frac{1}{2} - \frac{1}{2n}$ 이상이고, $0$으로 가지 않습니다.
:::
