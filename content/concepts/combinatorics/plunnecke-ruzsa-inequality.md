---
title: 플뤼네케–루자 부등식
title_en: Plünnecke–Ruzsa Inequality
aliases: [플뤼네케-루자 부등식, Plünnecke–Ruzsa inequalities, 합의 꼴의 루자 삼각부등식]
kind: theorem
field: combinatorics
msc: ["11B13", "11B30", "11P70"]
level: undergrad
summary: A 에 B 를 더했을 때 크기가 K 배를 넘지 않으면, B 를 k 번 더하고 l 번 뺀 집합의 크기는 K 의 k + l 제곱에 |A| 를 곱한 것을 넘지 않는다. 플뤼네케 부등식과 루자 삼각부등식으로 증명하고, 부호가 모두 더하기인 꼴의 삼각부등식도 얻는다.
requires: [group, finite-set, sumset, iterated-sumset, power-of-a-real-number, ruzsa-distance, plunnecke-inequality, ruzsa-triangle-inequality, petridis-lemma, subset-of-finite-set, square-root-exists, natural-logarithm, laws-of-logarithm]
proof: full
sources:
  - ref: petridis-plunnecke-estimates
    loc: "1 Introduction, Theorem 1.2, p. 2; 3 Plünnecke-Ruzsa Inequalities, Proof of Theorem 1.2, p. 8"
    checked: original
    note: "Theorem 1.2 가 (1)의 (i)이고, 증명은 출처의 것이다. 출처는 k + l > 1 이라는 조건을 붙이고, 이 항목은 k 와 l 이 0 이상이면 모두 성립한다는 것을 적었다."
  - ref: sanders-structure-of-set-addition
    loc: "3. Plünnecke's inequality, Corollary 3.5, p. 10"
    checked: original
    note: "|A + A| ≤ K|A| 일 때의 (2)이고, 증명의 길도 같다."
  - ref: sanders-structure-of-set-addition
    loc: "3. Plünnecke's inequality, Lemma 3.4, p. 9"
    checked: original
    note: "출처가 결론으로 적은 |B||A + C| ≤ |A − B||B − C| 는 (3)의 (i)에서 가운데 집합의 부호를 바꾼 것과 같다. 출처의 증명은 (a(s) − b, b − c(s)) 의 두 성분의 합이 s 라고 적는데, 더한 값은 a(s) − c(s) 이고 출처에서 s 는 a(s) + c(s) 이다. 이 항목은 (3)의 (i)을 페트리디스 보조정리로 증명한다."
  - ref: green-ruzsa-freiman-theorem
    loc: "1. Introduction 의 Notation and Tools, Proposition 1.3, p. 4"
    checked: original
    note: "|A + A| 에 관한 (2)를 k, l 이 0 이상인 정수일 때로 적고 증명 없이 인용한다."
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/PluenneckeRuzsa.lean:173–189 (ruzsa_triangle_inequality_mul_mul_mul), 191–196 (ruzsa_triangle_inequality_mul_div_div), 229–255 (pluennecke_ruzsa_inequality_pow_div_pow_mul, pluennecke_ruzsa_inequality_pow_div_pow_div)"
    checked: original
    note: "덧셈 표기로 읽으면 173–189줄이 (3)의 (i)이고 229–255줄이 (1)이다. (3)의 (i)의 증명은 이 형식 증명과 같은 길이다. 191–196줄은 가운데 집합의 부호를 바꾼 꼴 |A + C||B| ≤ |A − B||B − C| 이다. 229–230줄의 설명은 더하기 꼴이 빼기 꼴보다 참으로 어렵고 두 가지로 세는 논증을 쓸 수 없다고 적는다."
  - ref: afp-additive-combinatorics
    loc: "Pluennecke_Ruzsa_Inequality.thy:626–663 (Pluennecke_Ruzsa_ineq), 668–698 (Pluennecke_Ruzsa_ineq_alt, Pluennecke_Ruzsa_ineq_alt_2)"
    checked: original
    note: "k 와 l 이 1 이상일 때의 (1)의 (i)과 (2)의 형식 증명이다."
  - ref: green-finite-field-models
    loc: "10. Freiman's Theorem, p. 21"
    checked: original
    note: "|A + A| ≤ K|A| 이면 양의 정수 s, t 에서 |sA − tA| ≤ K^{s+t}|A| 라는 것을 플뤼네케 부등식(Plünnecke's inequality)이라는 이름으로 증명 없이 인용한다. (2)의 앞의 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 [[group|아벨군]]이고 $A$, $B$, $C$가 $G$의 [[finite-set|유한]] 부분집합이라 하자. 덧셈집합은 [[sumset|덧셈집합]]의 것이고, $A^{+k,-l}$은 $A$의 원소 $k$개의 합에서 $A$의 원소 $l$개의 합을 뺀 것 전체의 집합, 곧 [[iterated-sumset|여러 겹 덧셈집합]]의 것이다. $k$, $l$은 $0$ 이상인 정수이고 $K$는 실수이며, 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]이다.

1. (플뤼네케–루자 부등식) $A \ne \emptyset$이라 하자.
   - (i) $|A + B| \le K|A|$이면 $|B^{+k,-l}| \le K^{k+l}|A|$이다.
   - (ii) $|A + (-B)| \le K|A|$이면 $|B^{+k,-l}| \le K^{k+l}|A|$이다.
2. (한 집합의 경우) $A \ne \emptyset$이고 $|A + A| \le K|A|$이거나 $|A + (-A)| \le K|A|$이면 $|A^{+k,-l}| \le K^{k+l}|A|$이다.
3. (모든 부호가 더하기인 삼각부등식) $A$, $B$, $C$는 공집합이어도 된다.
   - (i) $|A|\,|B + C| \le |A + B|\,|A + C|$이다.
   - (ii) $|B|\,|A + A| \le |A + B|^2$이고 $|B|\,|A + A| \le |A + (-B)|^2$이다. 특히 $|A|\,|A + A| \le |A + (-A)|^2$이다.
4. (루자 거리로 쓴 꼴) $A$, $B$, $C$가 공집합이 아니면 [[ruzsa-distance|루자 거리]] $d$에 대하여 $d(B, -C) \le d(A, -B) + d(A, -C)$이다. 특히 $d(A, -A) \le 2\,d(A, A)$이다.
:::

:::english
Let $G$ be an abelian group written additively and let $A$, $B$, $C$ be finite subsets of $G$. Sumsets are as in the entry on sumsets, and $A^{+k,-l}$ is the set of all differences of a sum of $k$ elements of $A$ and a sum of $l$ elements of $A$, as in the entry on iterated sumsets. $k$, $l$ are integers $\ge 0$, $K$ is a real number, and powers are powers of real numbers.

1. (Plünnecke–Ruzsa inequality) Let $A \ne \emptyset$.
   - (i) If $|A + B| \le K|A|$, then $|B^{+k,-l}| \le K^{k+l}|A|$.
   - (ii) If $|A + (-B)| \le K|A|$, then $|B^{+k,-l}| \le K^{k+l}|A|$.
2. (The case of one set) If $A \ne \emptyset$ and $|A + A| \le K|A|$ or $|A + (-A)| \le K|A|$, then $|A^{+k,-l}| \le K^{k+l}|A|$.
3. (Triangle inequality with all signs positive) $A$, $B$, $C$ may be empty.
   - (i) $|A|\,|B + C| \le |A + B|\,|A + C|$.
   - (ii) $|B|\,|A + A| \le |A + B|^2$ and $|B|\,|A + A| \le |A + (-B)|^2$. In particular $|A|\,|A + A| \le |A + (-A)|^2$.
4. (In terms of the Ruzsa distance) If $A$, $B$, $C$ are nonempty, then for the Ruzsa distance $d$ we have $d(B, -C) \le d(A, -B) + d(A, -C)$. In particular $d(A, -A) \le 2\,d(A, A)$.
:::

## 직관

[[plunnecke-inequality|플뤼네케 부등식]]은 더하기만 되풀이한 집합의 크기를 누르고, [[ruzsa-triangle-inequality|루자 삼각부등식]]은 두 집합의 차를 다른 집합과의 합으로 누릅니다. 둘을 이으면 더하기와 빼기를 섞은 집합도 누를 수 있습니다. $B^{+k}$와 $B^{+l}$ 사이의 "거리"를 $X$를 거쳐 재는데, $X$에서 두 집합까지의 값은 플뤼네케 부등식이 알려 줍니다.

(2)는 정보 하나를 여러 덧셈집합에 한꺼번에 쓰게 해 줍니다. 한 번 더해 보고 크기가 $K$배를 넘지 않았다면, 그 뒤로 몇 번을 더하고 빼든 한 번마다 $K$배만 치르면 됩니다. 가정을 합 $A + A$로 하든 차 $A + (-A)$로 하든 상관없습니다. $|A + A| \le K|A|$이면 $|A + (-A)| \le K^2|A|$이고, 그 거꾸로도 같은 꼴입니다.

(3)의 (i)은 루자 삼각부등식과 모양이 거의 같지만 증명은 다릅니다. $b - c$를 $a$를 거쳐 나누면 $a$가 지워지는데, $b + c$를 $(a + b) + (a + c)$로 만들면 $a$가 두 번 남습니다. 그래서 쌍을 세는 대신 [[petridis-lemma|페트리디스 보조정리]]를 씁니다.

## 증명

:::idea
플뤼네케 부등식의 $X$를 잡고, 루자 삼각부등식의 가운데 자리에 $X$를 놓습니다.
:::

:::hint
$|X|\,|B^{+k} + (-B^{+l})|$를 $|X + B^{+k}|$와 $|X + B^{+l}|$로 누르세요.
:::

:::hint
(3)의 (i)에서는 최소 비율을 갖는 $X \subseteq A$에 대하여 $|B + C| \le |X + B + C|$를 쓰세요.
:::

:::proof
**(1)** (i) 플뤼네케 부등식의 (1)의 $X$를 잡는다. $X$는 공집합이 아니고 $X \subseteq A$이다. $B^{+k}$와 $B^{+l}$은 유한집합이므로(여러 겹 덧셈집합의 (1)) 루자 삼각부등식의 (2)의 (i)에 의해
$$
\begin{aligned}
|X|\,|B^{+k,-l}| &\le |X + B^{+k}|\,|X + B^{+l}| \\
&\le K^k|X| \cdot K^l|X| \\
&= K^{k+l}|X|^2
\end{aligned}
$$
이다. 양변을 $|X| > 0$으로 나누면 $|B^{+k,-l}| \le K^{k+l}|X|$이다. $0 \le |A + B| \le K|A|$이고 $|A| > 0$이므로 $K \ge 0$이고, 따라서 $K^{k+l} \ge 0$이다(실수의 거듭제곱의 (6)의 (i)). $|X| \le |A|$이므로 원하는 부등식이다.

(ii) (i)을 $A$와 $-B$에 쓰면 $|(-B)^{+k,-l}| \le K^{k+l}|A|$이다. 여러 겹 덧셈집합의 (2)와 덧셈집합의 (1)의 (iii)에 의해
$$
\begin{aligned}
(-B)^{+k,-l} &= \bigl(-B^{+k}\bigr) + B^{+l} \\
&= -\bigl(B^{+k,-l}\bigr)
\end{aligned}
$$
이므로, 덧셈집합의 (3)의 (iii)에 의해 $|(-B)^{+k,-l}| = |B^{+k,-l}|$이다.

**(2)** (1)에서 $B = A$로 둔다.

**(3)** (i) $A = \emptyset$이거나 $B + C = \emptyset$이면 왼쪽이 $0$이다. 그렇지 않다고 하고, 페트리디스 보조정리의 (2)의 $X \subseteq A$를 잡는다. $X$와 $B + C$는 공집합이 아니므로 덧셈집합의 (4)에 의해 $|B + C| \le |X + B + C|$이다. 또 $X + C \subseteq A + C$이다. 따라서 페트리디스 보조정리의 (2)의 (iii)과 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해
$$
\begin{aligned}
|A|\,|B + C| &\le |X + B + C|\,|A| \\
&\le |A + B|\,|X + C| \\
&\le |A + B|\,|A + C|
\end{aligned}
$$
이다. (ii) 첫째 부등식은 (i)에서 $A$, $B$, $C$ 자리에 차례로 $B$, $A$, $A$를 넣은 것이다. 둘째 부등식은 첫째 부등식의 $B$ 자리에 $-B$를 넣고 $|-B| = |B|$를 쓴 것이다. 셋째 부등식은 둘째 부등식에서 $B = A$로 둔 것이다.

**(4)** $-(-B) = B$이고 $|-B| = |B|$이므로 $d(A, -B) = \ln\dfrac{|A + B|}{\sqrt{|A|\,|B|}}$이고, $d(A, -C)$와 $d(B, -C)$도 같은 꼴이다. (3)의 (i)의 양변을 양수 $|A|\sqrt{|B|\,|C|}$로 나누면 [[square-root-exists|제곱근의 존재]]의 (1)과 (2)에 의해
$$
\begin{aligned}
&\frac{|B + C|}{\sqrt{|B|\,|C|}} \\
&\quad \le \frac{|A + B|}{\sqrt{|A|\,|B|}} \cdot \frac{|A + C|}{\sqrt{|A|\,|C|}}
\end{aligned}
$$
이다. 로그를 취하면 [[natural-logarithm|자연로그]]의 (3)과 [[laws-of-logarithm|로그의 성질]]의 (1)에 의해 첫째 부등식이다. 여기서 $A$, $B$, $C$ 자리에 차례로 $-A$, $A$, $A$를 넣으면 $d(A, -A) \le 2\,d(-A, -A)$이고, 루자 거리의 (2)에 의해 $d(-A, -A) = d(A, A)$이다.
:::

## 예시와 반례

:::example[더하고 뺀 집합의 크기]
$\mathbb{Z}$에서 $A = \{0, 1, 3\}$이면 $|A + A| = 6 = 2|A|$이므로 $K = 2$입니다. (2)는 $|A^{+2,-1}| \le 2^3 \cdot 3 = 24$를 줍니다. 실제로 $A^{+2,-1} = \{0, 1, 2, 3, 4, 6\} + \{0, -1, -3\} = \{-3, -2, \dots, 6\}$은 원소가 $10$개입니다.
:::

:::example[차로 합을 누르기]
$|A| = 10$이고 $|A + (-A)| = 31$이면 (3)의 (ii)에 의해 $10 \cdot |A + A| \le 961$이므로 $|A + A| \le 96$입니다. 원소가 $10$개인 집합에서 $|A + A|$는 언제나 $55$ 이하이므로(여러 겹 덧셈집합의 (6)) 이 경우에는 새로 얻는 것이 없습니다. $|A| = 100$이고 $|A + (-A)| = 301$이면 $|A + A| \le 906$이고, 여러 겹 덧셈집합의 (6)이 주는 $5050$보다 훨씬 작습니다.
:::

:::counterexample[더해지는 쪽은 누르지 못하는 예]
(1)이 누르는 것은 $B$의 여러 겹 덧셈집합이고, $A$의 것은 아닙니다. $\mathbb{Z}$에서 $A = \{1, 10, 100\}$, $B = \{0\}$이면 $A + B = A$이므로 $K = 1$로 둘 수 있습니다. $B^{+k,-l} = \{0\}$은 원소가 하나여서 (1)과 맞지만, $A + A = \{2, 11, 20, 101, 110, 200\}$은 원소가 $6$개로 $K^2|A| = 3$보다 많습니다.
:::

## 확인 질문

:::check[$|A + B| \le 3|A|$이면 $|B + B + (-B)|$는 $|A|$의 몇 배 이하인가요?]
(1)의 (i)에서 $k = 2$, $l = 1$이므로 $3^3 = 27$배 이하입니다.
:::

:::check[$k = l = 0$이면 (1)은 무엇을 말하나요?]
$B^{+0,-0} = \{0\}$이고 $K^0 = 1$이므로 $1 \le |A|$라는 말입니다. $A \ne \emptyset$이라는 가정이 여기서도 필요합니다.
:::
