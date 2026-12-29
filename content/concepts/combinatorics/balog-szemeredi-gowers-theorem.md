---
title: 발로그–세메레디–가워스 정리
title_en: Balog–Szemerédi–Gowers Theorem
aliases: [BSG 정리, 발로그–세메레디 정리, Balog–Szemerédi–Gowers lemma]
kind: theorem
field: combinatorics
msc: ["11B30", "11B13", "05C35"]
level: undergrad
summary: 크기가 같은 두 유한집합의 덧셈 에너지가 가능한 가장 큰 값의 일정한 비율 이상이면, 두 집합에 덧셈집합이 작은 큰 부분집합이 하나씩 있다는 것을 명시한 상수와 함께 증명한다. 한 집합의 경우에는 에너지가 큰 것과 배증 상수가 작은 큰 부분집합이 있는 것이 상수를 빼면 같은 조건이라는 것도 얻는다.
requires: [group, finite-set, sumset, additive-energy, energy-and-sumset-size, paths-of-length-three-in-dense-graphs, ruzsa-triangle-inequality, plunnecke-ruzsa-inequality, ruzsa-calculus-examples, counting-by-fibres, image-of-finite-set, subset-of-finite-set, double-counting, sum-over-a-finite-set]
proof: full
sources:
  - ref: afp-additive-combinatorics
    loc: "Balog_Szemeredi_Gowers_Main_Proof.thy:673–1177 (obtains_subsets_differenceset_card_bound), 1180–1219 (Balog_Szemeredi_Gowers), 1221–1265 (Balog_Szemeredi_Gowers_sumset)"
    checked: original
    note: "출처는 집합 하나 A 에 대하여 에너지를 |A|³ 으로 나눈 값을 2c 로 두고, |A′| ≥ c²|A|/4 이고 |A′ + (−A′)| ≤ 2³⁰|A|/c³⁴ 인 부분집합과, 덧셈집합에 대한 같은 꼴의 부분집합을 얻는다. 길이 3 인 걸음의 보조정리를 자주 나오는 차가 정하는 이분 그래프에 쓰고 삼각부등식으로 마치는 줄기는 같다. 이 항목은 두 집합의 합으로 적고, 차와 합의 어림을 같은 부분집합에서 함께 얻으며, 상수를 앞의 보조정리에 맞추어 다시 계산했다. (3)의 (ii)는 덧붙인 것이다."
  - ref: sanders-structure-of-set-addition
    loc: "참고문헌 [BS94], p. 36"
    checked: original
    note: "발로그와 세메레디의 1994년 논문의 서지이다. 역사 절의 연도의 근거이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 [[group|아벨군]]이고 $A$, $B$가 $G$의 [[finite-set|유한]] 부분집합이라 하자. 덧셈집합은 [[sumset|덧셈집합]]의 것이고 덧셈 에너지 $E_{+}$는 [[additive-energy|덧셈 에너지]]의 것이다. $K$는 양의 실수이다.

1. (두 집합의 꼴) $|A| = |B| = n \ge 1$이고 $E_{+}(A, B) \ge n^3/K$라 하자. 그러면 $K \ge 1$이고, $A' \subseteq A$와 $B' \subseteq B$가 있어 다음이 성립한다.
   $$
   \begin{gathered}
   |A'| \ge \frac{n}{16K}, \qquad |B'| \ge \frac{n}{8K}, \\
   |A' + B'| \le 2^{20} K^{8} n
   \end{gathered}
   $$
2. (한 집합의 합과 차) (1)의 $A'$은 다음도 만족한다.
   $$
   \begin{aligned}
   |A' + A'| &\le 2^{43} K^{17} n, \\
   |A' + (-A')| &\le 2^{43} K^{17} n
   \end{aligned}
   $$
3. (한 집합의 에너지와 [[ruzsa-calculus-examples|배증 상수]]) $A \ne \emptyset$이라 하자.
   - (i) $E_{+}(A, A) \ge |A|^3/K$이면, $|A'| \ge |A|/(16K)$이고 $|A' + A'| \le 2^{47}K^{18}|A'|$인 $A' \subseteq A$가 있다.
   - (ii) $|A'| \ge |A|/K$이고 $|A' + A'| \le K|A'|$인 $A' \subseteq A$가 있으면 $E_{+}(A, A) \ge |A|^3/K^4$이다.
:::

:::english
Let $G$ be an abelian group written additively and let $A$, $B$ be finite subsets of $G$. Sumsets are as in the entry on sumsets and the additive energy $E_{+}$ is as in the entry on additive energy. $K$ is a positive real number.

1. (Two sets) Let $|A| = |B| = n \ge 1$ and $E_{+}(A, B) \ge n^3/K$. Then $K \ge 1$, and there are $A' \subseteq A$ and $B' \subseteq B$ such that
   $$
   \begin{gathered}
   |A'| \ge \frac{n}{16K}, \qquad |B'| \ge \frac{n}{8K}, \\
   |A' + B'| \le 2^{20} K^{8} n.
   \end{gathered}
   $$
2. (Sums and differences within one set) The set $A'$ of (1) also satisfies
   $$
   \begin{aligned}
   |A' + A'| &\le 2^{43} K^{17} n, \\
   |A' + (-A')| &\le 2^{43} K^{17} n.
   \end{aligned}
   $$
3. (Energy and doubling constant of one set) Let $A \ne \emptyset$.
   - (i) If $E_{+}(A, A) \ge |A|^3/K$, then there is $A' \subseteq A$ with $|A'| \ge |A|/(16K)$ and $|A' + A'| \le 2^{47}K^{18}|A'|$.
   - (ii) If there is $A' \subseteq A$ with $|A'| \ge |A|/K$ and $|A' + A'| \le K|A'|$, then $E_{+}(A, A) \ge |A|^3/K^4$.
:::

## 직관

[[energy-and-sumset-size|덧셈 에너지와 덧셈집합의 크기]]에서 덧셈집합이 작으면 에너지가 크지만, 거꾸로는 거짓이라는 것을 보았습니다. 거기서 든 반례는 정돈된 절반과 흩어진 절반을 합친 집합이었습니다. 이 정리는 에너지가 큰 집합이라면 전체가 정돈되어 있지는 않아도 정돈된 큰 조각을 언제나 품고 있다고 말합니다.

증명은 $A$와 $B$ 사이에 관계를 하나 그립니다. $a + b$가 여러 번 나오는 합일 때 $a$와 $b$를 잇습니다. 자주 나오는 합은 많아야 $2Kn$개인데도 이어진 쌍은 많습니다. 이제 이어져 있지 않을 수도 있는 $x \in A$와 $y \in B$를 봅시다. $x$에서 $y'$, $x'$을 거쳐 $y$로 가는 세 걸음이 있으면
$$
\begin{aligned}
x + y &= (x + y') - (x' + y') \\
&\qquad + (x' + y)
\end{aligned}
$$
이므로 $x + y$는 자주 나오는 합 셋으로 쓰입니다. 세 걸음이 많으면 $x + y$를 그렇게 쓰는 방법도 많습니다. 자주 나오는 합 셋을 고르는 방법은 $(2Kn)^3$가지 이하이므로, 서로 다른 $x + y$는 많을 수 없습니다.

상수 $2^{43}$과 지수 $17$은 이 증명이 주는 값이고, 가장 좋은 값이라는 뜻은 없습니다. 눈여겨볼 것은 상수가 $K$만으로 정해지고 $n$이나 군 $G$에 따라 달라지지 않는다는 점입니다.

## 증명

:::idea
자주 나오는 합이 정하는 관계에 세 걸음 보조정리를 쓰고, $A' + B'$의 원소마다 자주 나오는 합 셋으로 쓰는 방법의 수를 셉니다. 합과 차는 삼각부등식으로 옮깁니다.
:::

:::hint
덧셈 에너지와 덧셈집합의 크기의 (3)의 $S$로 $R = \{(a, b) : a + b \in S\}$를 만드세요. $|R| \ge \frac{1}{2K}n^2$입니다.
:::

:::hint
$x$와 $y$를 정하면 세 걸음 $(y', x')$은 세 합 $(x + y', x' + y', x' + y)$에서 되찾을 수 있습니다.
:::

:::proof
**(1)** [[energy-and-sumset-size|덧셈 에너지와 덧셈집합의 크기]]의 (3)에 의해 $K \ge 1$이고, 거기의 집합 $S$는 $|S| \le 2Kn$을 만족하며
$$
R = \{(a, b) \in A \times B : a + b \in S\}
$$
라 하면 $|R| \ge n^2/(2K)$이다. $c = 1/(2K)$로 두면 $|R| \ge c\,|A|\,|B|$이므로 [[paths-of-length-three-in-dense-graphs|쌍이 많은 관계의 세 걸음]]을 $X = A$, $Y = B$에 쓸 수 있다. 그 $X'$, $Y'$을 $A'$, $B'$이라 하면
$$
\begin{aligned}
|A'| &\ge \frac{cn}{8} = \frac{n}{16K}, \\
|B'| &\ge \frac{cn}{4} = \frac{n}{8K}
\end{aligned}
$$
이고, 모든 $x \in A'$, $y \in B'$에서 세 걸음의 집합 $P(x, y)$는
$$
|P(x, y)| \ge \frac{c^5n^2}{2^{12}} = \frac{n^2}{2^{17}K^5}
$$
을 만족한다. 이 오른쪽 수를 $q$라 하자.

$D = A' + B'$이라 하고 $d \in D$라 하자. $d = x + y$인 $x \in A'$과 $y \in B'$이 있다. $(y', x') \in P(x, y)$에
$$
(x + y',\ x' + y',\ x' + y)
$$
를 대응시킨다. $(x, y')$, $(x', y')$, $(x', y)$가 모두 $R$에 속하므로 세 성분은 $S$에 속한다. $x$와 $y$는 정해져 있으므로 첫째 성분은 $y'$을, 셋째 성분은 $x'$을 정한다. 곧 이 함수는 단사이다. 또 값을 $(s_1, s_2, s_3)$이라 하면
$$
\begin{aligned}
s_1 - s_2 + s_3 &= (x + y') - (x' + y') \\
&\qquad + (x' + y) \\
&= x + y = d
\end{aligned}
$$
이다. 따라서 집합
$$
\begin{aligned}
T_d = \{(s_1, s_2, s_3) : {}&s_1, s_2, s_3 \in S, \\
&s_1 - s_2 + s_3 = d\}
\end{aligned}
$$
은 원소를 $q$개 이상 갖는다([[image-of-finite-set|유한집합의 상]]의 (2)와 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)). $d$가 다르면 $T_d$는 서로소이고, 모두 $S$의 원소 셋의 순서 있는 묶음 전체의 집합에 들어 있다. 그 집합의 원소는 $|S|^3$개이다([[double-counting|두 가지로 세기]]의 (4)). [[counting-by-fibres|섬유로 나누어 세기]]의 (4)와 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)에 의해
$$
|D| \cdot q \le \sum_{d \in D} |T_d| \le |S|^3 \le 8K^3n^3
$$
이다. $q > 0$으로 나누면
$$
\begin{aligned}
|A' + B'| &\le 8K^3n^3 \cdot \frac{2^{17}K^5}{n^2} \\
&= 2^{20}K^8n
\end{aligned}
$$
이다.

**(2)** [[ruzsa-triangle-inequality|루자 삼각부등식]]의 (3)의 (i)과 [[plunnecke-ruzsa-inequality|플뤼네케–루자 부등식]]의 (3)의 (ii)에 의해 $|B'|\,|A' + (-A')|$과 $|B'|\,|A' + A'|$은 모두 $|A' + B'|^2$ 이하이다. $|B'| \ge n/(8K) > 0$이므로 두 수 $|A' + (-A')|$, $|A' + A'|$은 모두
$$
\begin{aligned}
\frac{|A' + B'|^2}{|B'|} &\le 2^{40}K^{16}n^2 \cdot \frac{8K}{n} \\
&= 2^{43}K^{17}n
\end{aligned}
$$
이하이다.

**(3)** (i) (1)과 (2)를 $B = A$, $n = |A|$에 쓴다. $n \le 16K|A'|$이므로
$$
\begin{aligned}
|A' + A'| &\le 2^{43}K^{17} \cdot 16K|A'| \\
&= 2^{47}K^{18}|A'|
\end{aligned}
$$
이다.

(ii) 덧셈 에너지의 (2)의 (iv)와 덧셈 에너지와 덧셈집합의 크기의 (2)의 (iii)에 의해
$$
\begin{aligned}
E_{+}(A, A) &\ge E_{+}(A', A') \ge \frac{|A'|^3}{K} \\
&\ge \frac{|A|^3}{K^4}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[정돈된 절반을 찾아 주는 예]
$m$이 자연수이고 $A = \{1, \dots, m\} \cup \{2^{m+i} : 1 \le i \le m\}$이라 합시다. 덧셈 에너지와 덧셈집합의 크기의 (4)에 의해 $E_{+}(A, A) \ge |A|^3/12$이므로 (3)의 (i)을 $K = 12$로 쓸 수 있습니다. 그런 부분집합을 직접 찾을 수도 있습니다. $A' = \{1, \dots, m\}$이면 $|A'| = |A|/2$이고 $|A' + A'| = 2m - 1 < 2|A'|$입니다. 정리의 상수보다 훨씬 좋습니다. 정리는 $A$의 모양을 모르고 에너지만 알 때에도 쓸 수 있습니다.
:::

:::example[에너지가 가장 큰 경우]
$|A| = |B| = n$이고 $E_{+}(A, B) = n^3$이면 $K = 1$로 둘 수 있습니다. 이때 자주 나오는 합의 문턱은 $\frac{n}{2}$입니다. $A = B$이면 덧셈 에너지의 (3)의 (iii)에 의해 $A$는 부분군의 잉여류이고, $A' = A$로 두면 $|A' + A'| = |A'|$입니다.
:::

:::counterexample[부분집합으로 줄이지 않은 결론]
(3)의 (i)에서 $A' = A$로 둘 수 있다고 하면 거짓입니다. 바로 위 첫째 예의 집합은 모든 $m$에서 $K = 12$의 가정을 만족하지만, $|A + A| \ge |A|^2/8 = \frac{m}{4}|A|$입니다. $m > 4 \cdot 2^{47} \cdot 12^{18}$이면 $|A + A| > 2^{47} \cdot 12^{18}|A|$입니다.
:::

## 역사와 맥락

발로그와 세메레디의 논문 *A statistical theorem of set addition*은 1994년에 나왔습니다. 이 정리의 형식 증명(출처 항목 `afp-additive-combinatorics`)은 가워스의 노트에 있는 증명의 순서를 따른다고 적고 있습니다.

## 확인 질문

:::check[(1)의 가정에 $K = \frac{1}{2}$을 넣으면 어떻게 되나요?]
$E_{+}(A, B) \ge 2n^3$이 되는데, 덧셈 에너지의 (3)에 의해 $E_{+}(A, B) \le n^3$이므로 이런 $A$, $B$는 없습니다. 그래서 진술은 $K$가 양수라고만 가정하고 $K \ge 1$을 결론에 적었습니다.
:::

:::check[$|A' + B'| \le 2^{20}K^8n$이 아무 정보도 주지 않는 것은 $n$이 어떤 범위일 때인가요?]
언제나 $|A' + B'| \le |A'|\,|B'| \le n^2$입니다. $n \le 2^{20}K^8$이면 $n^2 \le 2^{20}K^8n$이므로 (1)의 셋째 부등식은 저절로 성립합니다. 이 부등식은 $K$를 정해 두고 $n$이 커질 때 뜻이 있습니다.
:::
