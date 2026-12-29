---
title: 덧셈 에너지와 덧셈집합의 크기
title_en: Additive Energy and the Size of a Sumset
aliases: [에너지와 코시–슈바르츠 부등식, 자주 나오는 합, energy and sumset size, popular sums]
kind: theorem
field: combinatorics
msc: ["11B30", "11B13"]
level: undergrad
summary: 코시–슈바르츠 부등식으로, 덧셈집합이 작으면 덧셈 에너지가 크다는 것을 증명한다. 에너지가 크면 여러 번 나오는 합만으로도 많은 쌍을 얻는다는 것을 보이고, 에너지가 크지만 덧셈집합도 큰 집합을 들어 처음 부등식의 역이 거짓임을 보인다.
requires: [group, finite-set, sumset, additive-energy, sum-over-a-finite-set, cauchy-schwarz-inequality, ruzsa-calculus-examples, prime-power-divisors, disjoint-union-count, mathematical-induction]
proof: full
sources:
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/Energy.lean:140–151 (card_sq_le_card_mul_mulEnergy), 153–159 (le_card_mul_mul_mulEnergy)"
    checked: original
    note: "덧셈 표기로 읽으면 앞의 것이 (2)의 (i), 뒤의 것이 (2)의 (ii)의 첫째 부등식의 형식 증명이고, 같은 코시–슈바르츠 부등식을 쓴다."
  - ref: solymosi-multiplicative-energy
    loc: "2.1절, p. 3 (Lemma 2.3 바로 아래의 부등식과 각주 1); 2.3절, p. 5"
    checked: original
    note: "실수의 집합의 곱셈 에너지에 대한 (2)의 (ii)의 첫째 부등식을 코시–슈바르츠 꼴의 부등식이라 하고 증명 없이 쓴다."
  - ref: afp-additive-combinatorics
    loc: "Balog_Szemeredi_Gowers_Main_Proof.thy:597–670 (popular_differences_card)"
    checked: original
    note: "(3)과 같은 발상을 집합 하나의 차에 대하여 적는다. 출처는 자주 나오는 차의 개수를 아래에서 어림하고, 이 항목은 자주 나오는 합의 개수를 위에서, 그런 합을 만드는 쌍의 개수를 아래에서 어림한다."
  - ref: green-ruzsa-freiman-theorem
    loc: "3. The Bogolyubov-Chang argument, 식 (3.5), p. 8"
    checked: original
    note: "덧셈집합이 작으면 지시함수의 푸리에 계수의 네제곱의 합이 크다는 부등식을 코시–슈바르츠 부등식으로 얻는다. (2)의 (iii)과 같은 발상을 푸리에 변환으로 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 [[group|아벨군]]이고 $A$, $B$가 $G$의 [[finite-set|유한]] 부분집합이라 하자. 덧셈집합은 [[sumset|덧셈집합]]의 것이고, 표현의 수 $r_{A,B}(s)$와 덧셈 에너지 $E_{+}(A, B)$는 [[additive-energy|덧셈 에너지]]의 것이다. $K$는 양의 실수이다.

1. (합의 제곱) $S$가 유한집합이고 $f : S \to \mathbb{R}$가 함수이면
   $$
   \Bigl(\sum_{s \in S} f(s)\Bigr)^2 \le |S| \sum_{s \in S} f(s)^2
   $$
   이다.
2. (덧셈집합이 작으면 에너지가 크다)
   - (i) $S$가 $G$의 유한 부분집합이면 $a + b \in S$인 쌍 $(a, b) \in A \times B$의 개수의 제곱은 $|S|\,E_{+}(A, B)$ 이하이다.
   - (ii) $|A|^2|B|^2 \le |A + B|\,E_{+}(A, B)$이고 $|A|^2|B|^2 \le |A + (-B)|\,E_{+}(A, B)$이다.
   - (iii) $|A + A| \le K|A|$이거나 $|A + (-A)| \le K|A|$이면 $E_{+}(A, A) \ge |A|^3/K$이다.
3. (자주 나오는 합) $|A| = |B| = n \ge 1$이고 $E_{+}(A, B) \ge n^3/K$라 하자.
   $$
   S = \Bigl\{s \in A + B : r_{A,B}(s) \ge \frac{n}{2K}\Bigr\}
   $$
   로 두면 $K \ge 1$이고 $|S| \le 2Kn$이며
   $$
   \sum_{s \in S} r_{A,B}(s) \ge \frac{n^2}{2K}
   $$
   이다. 왼쪽의 합은 $a + b \in S$인 쌍 $(a, b) \in A \times B$의 개수이다.
4. (에너지와 덧셈집합이 함께 큰 예) $m$이 자연수이고
   $$
   \begin{aligned}
   A = {}&\{1, 2, \dots, m\} \\
   &\cup \{2^{m+i} : 1 \le i \le m\} \subseteq \mathbb{Z}
   \end{aligned}
   $$
   이면 $|A| = 2m$, $E_{+}(A, A) \ge |A|^3/12$, $|A + A| \ge |A|^2/8$이다. 따라서 모든 유한집합 $A \subseteq \mathbb{Z}$에서 "$E_{+}(A, A) \ge |A|^3/12$이면 $|A + A| \le C|A|$"가 성립하는 실수 $C$는 없다.
:::

:::english
Let $G$ be an abelian group written additively and let $A$, $B$ be finite subsets of $G$. Sumsets are as in the entry on sumsets, and the number of representations $r_{A,B}(s)$ and the additive energy $E_{+}(A, B)$ are as in the entry on additive energy. $K$ is a positive real number.

1. (Square of a sum) If $S$ is a finite set and $f : S \to \mathbb{R}$ is a function, then
   $$
   \Bigl(\sum_{s \in S} f(s)\Bigr)^2 \le |S| \sum_{s \in S} f(s)^2.
   $$
2. (A small sumset forces large energy)
   - (i) If $S$ is a finite subset of $G$, then the square of the number of pairs $(a, b) \in A \times B$ with $a + b \in S$ is at most $|S|\,E_{+}(A, B)$.
   - (ii) $|A|^2|B|^2 \le |A + B|\,E_{+}(A, B)$ and $|A|^2|B|^2 \le |A + (-B)|\,E_{+}(A, B)$.
   - (iii) If $|A + A| \le K|A|$ or $|A + (-A)| \le K|A|$, then $E_{+}(A, A) \ge |A|^3/K$.
3. (Popular sums) Let $|A| = |B| = n \ge 1$ and $E_{+}(A, B) \ge n^3/K$. Put
   $$
   S = \Bigl\{s \in A + B : r_{A,B}(s) \ge \frac{n}{2K}\Bigr\}.
   $$
   Then $K \ge 1$, $|S| \le 2Kn$ and
   $$
   \sum_{s \in S} r_{A,B}(s) \ge \frac{n^2}{2K}.
   $$
   The sum on the left is the number of pairs $(a, b) \in A \times B$ with $a + b \in S$.
4. (Large energy together with a large sumset) If $m$ is a natural number and
   $$
   \begin{aligned}
   A = {}&\{1, 2, \dots, m\} \\
   &\cup \{2^{m+i} : 1 \le i \le m\} \subseteq \mathbb{Z},
   \end{aligned}
   $$
   then $|A| = 2m$, $E_{+}(A, A) \ge |A|^3/12$ and $|A + A| \ge |A|^2/8$. Hence there is no real number $C$ such that for all finite sets $A \subseteq \mathbb{Z}$, "$E_{+}(A, A) \ge |A|^3/12$ implies $|A + A| \le C|A|$" holds.
:::

## 직관

$|A|\,|B|$개의 쌍을 합에 따라 상자 $|A + B|$개에 나누어 담는다고 합시다. 상자가 적으면 같은 상자에 들어가는 쌍이 많아집니다. 에너지는 상자에 든 쌍의 개수를 제곱해 더한 것입니다. 개수의 합이 정해져 있을 때 제곱의 합은 고르게 담을 때 가장 작으므로, (1)이 에너지의 아래쪽 어림을 줍니다. 이것이 (2)입니다.

(3)은 에너지가 크다는 정보를 쓰기 좋은 꼴로 바꿉니다. 쌍이 조금밖에 들지 않은 상자들은 에너지에 많이 보태지 못합니다. 그런 상자를 모두 버려도 에너지의 절반 이상이 남고, 남은 상자는 저마다 쌍을 많이 담고 있으므로 개수가 많을 수 없습니다.

(2)를 거꾸로 읽어 "에너지가 크면 덧셈집합이 작다"고 하면 거짓입니다. (4)의 집합은 절반이 등차수열이고 절반이 $2$의 거듭제곱입니다. 앞의 절반만으로도 에너지는 큽니다. 뒤의 절반은 서로 다른 합을 많이 만들어 $A + A$를 크게 합니다. 에너지는 집합의 일부만 정돈되어 있어도 커질 수 있고, 덧셈집합은 일부만 흩어져 있어도 커질 수 있습니다.

## 증명

:::idea
표현의 수 $r_{A,B}(s)$의 합은 쌍의 개수이고 제곱의 합은 에너지입니다. 둘을 코시–슈바르츠 부등식으로 잇습니다.
:::

:::hint
(1)에서 모든 값이 $1$인 함수와 $f$에 코시–슈바르츠 부등식을 쓰세요.
:::

:::hint
(3)에서 $r_{A,B}(s) < n/(2K)$인 $s$들이 에너지에 보태는 양은 $\frac{n}{2K} \sum r_{A,B}(s)$를 넘지 않습니다.
:::

:::proof
**(1)** $S = \emptyset$이면 양쪽이 $0$이다. $N = |S| \ge 1$이라 하고 전단사 $h : \{1, \dots, N\} \to S$를 하나 잡는다. 유한집합 위의 합의 정의와 그 (2)의 (ii)에 의해 $S$ 위의 합은 $k$번째 항이 $h(k)$에서의 값인 길이 $N$인 열의 합이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (4)에서 $x_k = 1$, $y_k = f(h(k))$로 두면
$$
\Bigl(\sum_{s \in S} f(s)\Bigr)^2 \le N \sum_{s \in S} f(s)^2
$$
이다.

**(2)** (i) $a + b \in S$인 쌍의 개수를 $t$라 하자. $s \in S$마다 $a + b = s$인 쌍이 $r_{A,B}(s)$개이므로 $t = \sum_{s \in S} r_{A,B}(s)$이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (6)). $S' = S \cup (A + B)$라 하면 (1)과, 유한집합 위의 합의 (5)의 (iii)과, 덧셈 에너지의 (1)의 (ii)에 의해
$$
\begin{aligned}
t^2 &\le |S| \sum_{s \in S} r_{A,B}(s)^2 \\
&\le |S| \sum_{s \in S'} r_{A,B}(s)^2 \\
&= |S|\,E_{+}(A, B)
\end{aligned}
$$
이다.

(ii) (i)에서 $S = A + B$로 두면 모든 쌍이 $a + b \in S$를 만족하므로 $t = |A|\,|B|$이고 첫째 부등식이다. 첫째 부등식을 $A$와 $-B$에 쓰고 $|-B| = |B|$와 $E_{+}(A, -B) = E_{+}(A, B)$를 쓰면(덧셈집합의 (3)의 (iii)과 덧셈 에너지의 (2)의 (i)) 둘째 부등식이다.

(iii) $A = \emptyset$이면 양쪽이 $0$이다. $A \ne \emptyset$이라 하자. (ii)에서 $B = A$로 두면 어느 가정에서나 $|A|^4 \le K|A|\,E_{+}(A, A)$이다. 양변을 $K|A| > 0$으로 나눈다.

**(3)** $r = r_{A,B}$로 줄여 쓰고 $T = (A + B) - S$(차집합)라 하자. 덧셈 에너지의 (3)의 (i)에 의해 $n^3/K \le E_{+}(A, B) \le n^3$이므로 $K \ge 1$이다. $s \in T$이면 $r(s) < n/(2K)$이고, 덧셈 에너지의 (1)의 (i)에 의해 $\sum_{s \in A + B} r(s) = n^2$이므로
$$
\begin{aligned}
\sum_{s \in T} r(s)^2 &\le \frac{n}{2K} \sum_{s \in T} r(s) \\
&\le \frac{n}{2K} \cdot n^2 = \frac{n^3}{2K}
\end{aligned}
$$
이다. 덧셈 에너지의 (1)의 (ii)와 유한집합 위의 합의 (5)의 (ii)에 의해
$$
\begin{aligned}
\sum_{s \in S} r(s)^2 &= E_{+}(A, B) - \sum_{s \in T} r(s)^2 \\
&\ge \frac{n^3}{K} - \frac{n^3}{2K} = \frac{n^3}{2K}
\end{aligned}
$$
이다. 모든 $s$에서 $r(s) \le n$이므로 왼쪽은 $n \sum_{s \in S} r(s)$ 이하이고, 양변을 $n$으로 나누면 마지막 부등식이다. 또 $s \in S$이면 $r(s) \ge n/(2K)$이므로
$$
|S| \cdot \frac{n}{2K} \le \sum_{s \in S} r(s) \le n^2
$$
이고, 따라서 $|S| \le 2Kn$이다. 마지막 문장은 (2)의 (i)의 증명의 첫 등식이다.

**(4)** $P = \{2^i : 0 \le i \le m - 1\}$이라 하고, $\varphi(x) = 2^{m+1}x$로 정한 단사인 준동형 $\varphi : \mathbb{Z} \to \mathbb{Z}$를 생각한다. [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 (ii)에 의해 $\{2^{m+i} : 1 \le i \le m\} = \varphi(P)$이다. [[ruzsa-calculus-examples|루자의 계산의 예]]의 (3)에 의해 $|P| = m$이고 $|P + P| = \frac{m(m + 1)}{2}$이다.

$0$ 이상인 모든 정수 $k$에서 $k + 1 \le 2^k$이다. $k = 0$이면 $1 \le 1$이고, $k + 1 \le 2^k$이면 $k + 2 \le 2(k + 1) \le 2^{k+1}$이다([[mathematical-induction|수학적 귀납법]]). 따라서 $\varphi(P)$의 모든 원소는 $2^{m+1} > m$ 이상이고, $\{1, \dots, m\}$과 $\varphi(P)$는 서로소이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $|A| = m + m = 2m$이다.

덧셈 에너지의 (2)의 (iv)와 (4)에 의해
$$
\begin{aligned}
E_{+}(A, A) &\ge \frac{m(2m^2 + 1)}{3} \\
&\ge \frac{2m^3}{3} = \frac{(2m)^3}{12}
\end{aligned}
$$
이다. 또 덧셈집합의 (5)에 의해 $A + A \supseteq \varphi(P) + \varphi(P) = \varphi(P + P)$이고 $\varphi$는 단사이므로
$$
|A + A| \ge \frac{m(m + 1)}{2} \ge \frac{m^2}{2} = \frac{(2m)^2}{8}
$$
이다.

마지막 문장을 보인다. 그런 실수 $C$가 있다고 하자. 모든 자연수 $m$에서 위의 $A$는 가정을 만족하므로 $\frac{|A|^2}{8} \le C|A|$, 곧 $\frac{m}{4} \le C$이다. $m$을 $4C$보다 큰 자연수로 잡으면 모순이다.
:::

## 예시와 반례

:::example[덧셈집합의 크기로 에너지 어림하기]
$\mathbb{Z}$에서 $|A| = 100$이고 $|A + A| = 250$이면 (2)의 (iii)에서 $K = 2.5$이므로 $E_{+}(A, A) \ge 10^6/2.5 = 400000$입니다. 원소가 $100$개인 집합의 에너지는 덧셈 에너지의 (3)에 의해 $10^4$과 $10^6$ 사이입니다.
:::

:::example[섞은 집합의 실제 값]
(4)에서 $m = 3$이면 $A = \{1, 2, 3, 16, 32, 64\}$입니다. 서로 다른 합은 $20$개이고 에너지는 $70$입니다. (4)가 주는 아래쪽 어림은 각각 $4.5$와 $18$입니다. $m = 10$이면 서로 다른 합은 $174$개이고 에너지는 $1260$입니다.
:::

:::counterexample[자주 나오는 합이 모든 쌍을 담지는 않는 예]
(3)의 $S$는 많은 쌍을 담지만 모든 쌍을 담지는 않을 수 있습니다. $A = B = \{1, 2, 3, 4\}$이면 $E_{+}(A, B) = 44$이므로 $K = \frac{64}{44} = \frac{16}{11}$로 둘 수 있고, $\frac{n}{2K} = \frac{11}{8}$입니다. 합 $2$와 $8$은 표현의 수가 $1$이어서 $S$에 들지 않습니다. $S = \{3, 4, 5, 6, 7\}$이고 $S$에 합이 드는 쌍은 $16$개 가운데 $14$개입니다.
:::

## 확인 질문

:::check[(2)의 (ii)의 첫째 부등식에서 등호가 성립하는 예를 하나 들 수 있나요?]
$A$와 $B$가 같은 유한 부분군 $H$이면 $|A + B| = |H|$이고 $r_{A,B}(s) = |H|$($s \in H$)이므로 $E_{+}(A, B) = |H|^3$입니다. 양쪽이 모두 $|H|^4$입니다.
:::

:::check[$|A| = |B| = 10$이고 $E_{+}(A, B) \ge 500$이면 (3)은 무엇을 말하나요?]
$n^3 = 1000$이므로 $K = 2$로 둡니다. 표현의 수가 $\frac{10}{4} = 2.5$ 이상, 곧 $3$ 이상인 합은 $40$개 이하이고, 합이 그런 수인 쌍은 $25$개 이상입니다.
:::
