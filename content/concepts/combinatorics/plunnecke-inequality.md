---
title: 플뤼네케 부등식
title_en: Plünnecke's Inequality
aliases: [플뤼네케의 부등식, Plünnecke inequality, Pluennecke inequality]
kind: theorem
field: combinatorics
msc: ["11B13", "11B30", "11P70"]
level: undergrad
summary: A 에 B 를 더했을 때 크기가 K 배를 넘지 않으면, A 의 어떤 부분집합 X 에서는 B 를 k 번 더해도 크기가 K 의 k 제곱 배를 넘지 않는다. 페트리디스 보조정리로 증명하고, B 를 k 번 더한 집합과 두 배가 작은 집합의 여러 겹 덧셈집합의 크기를 누른다.
requires: [group, finite-set, sumset, iterated-sumset, power-of-a-real-number, petridis-lemma, mathematical-induction, subset-of-finite-set, integers-modulo-n]
proof: full
sources:
  - ref: petridis-plunnecke-estimates
    loc: "3 Plünnecke-Ruzsa Inequalities, Theorem 3.1, p. 7; Theorem 1.1, p. 1; 플뤼네케와 루자의 증명에 관한 문단, p. 2"
    checked: original
    note: "Theorem 3.1 이 (1)의 (i)이고, 증명은 출처의 것이다. 출처는 A 가 공집합이 아니라는 것과 X 가 공집합이 아니라는 것을 진술에 적지 않는다. (1)의 (ii)는 출처의 Theorem 1.5(p. 3)이고, 같은 X 로 (i)과 함께 성립한다는 것을 적었다. Theorem 1.1 은 X 가 k 에 따라 달라도 되는 원래의 꼴과, 그 특별한 경우로 (2)의 (iii)의 앞부분을 적는다. 역사 절의 출처이다."
  - ref: sanders-structure-of-set-addition
    loc: "3. Plünnecke's inequality, Theorem 3.1, p. 8; Corollary 3.3, p. 9"
    checked: original
    note: "Theorem 3.1 은 (2)의 (iii)의 앞부분이고 Corollary 3.3 은 A 와 B 의 자리를 바꾼 (1)의 (i)이다. 8쪽의 설명이 역사 절의 출처이다."
  - ref: afp-additive-combinatorics
    loc: "Pluennecke_Ruzsa_Inequality.thy:505–553 (Cor_Plu_2_3), 559–621 (Cor_Plu_2_3_Pluennecke_ineq, Cor_Plu_2_3_1, Cor_Plu_2_3_2)"
    checked: original
    note: "(1)의 (i), (2)의 (i), (2)의 (iii)의 형식 증명이다. 형식 진술도 B 가 공집합인 경우를 허락한다."
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/PluenneckeRuzsa.lean:212–227 (card_mul_pow_le), 257–267 (pluennecke_ruzsa_inequality_pow_mul, pluennecke_ruzsa_inequality_pow_div)"
    checked: original
    note: "덧셈 표기로 읽으면 212–227줄은 비율이 가장 작은 집합에서 (1)의 (i)의 어림을 페트리디스의 부등식과 k 에 대한 귀납법으로 얻는 것이고, 257–267줄은 (2)의 (i)과 (ii)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 [[group|아벨군]]이고 $A$, $B$가 $G$의 [[finite-set|유한]] 부분집합이며 $A \ne \emptyset$이라 하자. $B$는 공집합이어도 된다. 덧셈집합은 [[sumset|덧셈집합]]의 것이고, $A^{+k}$는 [[iterated-sumset|여러 겹 덧셈집합]]의 $k$겹 덧셈집합이다. $K$는 실수이고 $K^k$는 [[power-of-a-real-number|실수의 거듭제곱]]이다($K^0 = 1$).

1. (플뤼네케 부등식) $|A + B| \le K|A|$이면, 다음을 모두 만족하는 공집합이 아닌 $X \subseteq A$가 있다.
   - (i) $0$ 이상인 모든 정수 $k$에서 $|X + B^{+k}| \le K^k|X|$이다.
   - (ii) $G$의 모든 유한 부분집합 $C$에서 $|X + B + C| \le K|X + C|$이다.
2. (여러 겹 덧셈집합의 크기) $k$가 $0$ 이상인 정수라 하자.
   - (i) $|A + B| \le K|A|$이면 $|B^{+k}| \le K^k|A|$이다.
   - (ii) $|A + (-B)| \le K|A|$이면 $|B^{+k}| \le K^k|A|$이다.
   - (iii) $|A + A| \le K|A|$이거나 $|A + (-A)| \le K|A|$이면 $|A^{+k}| \le K^k|A|$이다.
:::

:::english
Let $G$ be an abelian group written additively and let $A$, $B$ be finite subsets of $G$ with $A \ne \emptyset$; $B$ may be empty. Sumsets are as in the entry on sumsets and $A^{+k}$ is the $k$-fold sumset of the entry on iterated sumsets. $K$ is a real number and $K^k$ is the power of a real number ($K^0 = 1$).

1. (Plünnecke's inequality) If $|A + B| \le K|A|$, then there is a nonempty $X \subseteq A$ satisfying both of the following.
   - (i) $|X + B^{+k}| \le K^k|X|$ for every integer $k \ge 0$.
   - (ii) $|X + B + C| \le K|X + C|$ for every finite subset $C$ of $G$.
2. (Sizes of iterated sumsets) Let $k$ be an integer $\ge 0$.
   - (i) If $|A + B| \le K|A|$, then $|B^{+k}| \le K^k|A|$.
   - (ii) If $|A + (-B)| \le K|A|$, then $|B^{+k}| \le K^k|A|$.
   - (iii) If $|A + A| \le K|A|$ or $|A + (-A)| \le K|A|$, then $|A^{+k}| \le K^k|A|$.
:::

## 직관

이자가 붙는 예금을 생각합니다. $B$를 한 번 더하는 것이 한 해가 지나는 것이고, 그때 크기가 많아야 $K$배가 됩니다. 이자율이 해마다 같다면 $k$해 뒤에는 많아야 $K^k$배일 것입니다. 하지만 덧셈집합에서는 첫해의 비율 $|A + B| / |A|$만 알고 다음 해의 비율 $|A + B + B| / |A + B|$는 모릅니다. 첫해에는 얌전하던 집합의 일부가 다음 해에 크게 늘 수 있습니다.

정리는 말썽을 부리는 부분을 떼어 내면 된다고 말합니다. $A$의 부분집합 가운데 비율이 가장 작은 $X$만 남기면 해마다 같은 이자율이 적용됩니다. 그런 $X$에서 이 일이 되는 까닭이 [[petridis-lemma|페트리디스 보조정리]]입니다. 거기서 $C = B^{+k}$로 두는 것이 $k$해가 지난 뒤 한 해를 더 보내는 것입니다.

우리가 알고 싶은 것이 $B^{+k}$의 크기뿐이라면 $X$가 정확히 무엇인지는 몰라도 됩니다. $X + B^{+k}$는 $B^{+k}$를 옮긴 것을 품고 있으므로 $B^{+k}$보다 작지 않기 때문입니다.

## 증명

:::idea
$X$를 비율 $|X + B| / |X|$가 가장 작은 부분집합으로 잡고, 페트리디스 보조정리에서 $C = B^{+k}$로 두어 $k$에 대한 귀납법을 씁니다.
:::

:::hint
$X + B^{+(k+1)} = X + B + B^{+k}$입니다.
:::

:::hint
(2)의 (ii)에서는 $-B$에 (i)을 쓰세요. $(-B)^{+k}$와 $B^{+k}$의 원소의 개수를 견줍니다.
:::

:::proof
$|A| > 0$이고 $0 \le |A + B|$이므로, $|A + B| \le K|A|$이면 $K \ge 0$이다.

**(1)** 페트리디스 보조정리의 (2)의 $X$를 잡는다. (ii) 그 (2)의 (iii)과 가정에 의해
$$
\begin{aligned}
|X + B + C|\,|A| &\le |A + B|\,|X + C| \\
&\le K|A|\,|X + C|
\end{aligned}
$$
이고, 양변을 $|A| > 0$으로 나누면 된다. (i) $k$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $k = 0$이면 $B^{+0} = \{0\}$이고 $X + \{0\} = X$, $K^0 = 1$이므로 등호이다. $k$에서 성립한다고 하자. 여러 겹 덧셈집합의 (1)에 의해 $B^{+(k+1)} = B^{+k} + B$이고 $B^{+k}$는 유한집합이다. (ii)에서 $C = B^{+k}$로 두면
$$
\begin{aligned}
|X + B^{+(k+1)}| &= |X + B + B^{+k}| \\
&\le K|X + B^{+k}| \\
&\le K \cdot K^k|X|
\end{aligned}
$$
이다. 마지막 부등호에서 $K \ge 0$을 썼다. $K \cdot K^k = K^{k+1}$이므로(실수의 거듭제곱의 (1)) $k + 1$에서도 성립한다.

**(2)** (i) (1)의 $X$를 잡는다. $B^{+k} = \emptyset$이면 왼쪽이 $0$이고 오른쪽은 $K \ge 0$이므로 $0$ 이상이다(실수의 거듭제곱의 (6)의 (i)). $B^{+k} \ne \emptyset$이면 $X \ne \emptyset$이므로 덧셈집합의 (4)와 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해
$$
\begin{aligned}
|B^{+k}| &\le |X + B^{+k}| \\
&\le K^k|X| \le K^k|A|
\end{aligned}
$$
이다. (ii) (i)을 $A$와 $-B$에 쓰면 $|(-B)^{+k}| \le K^k|A|$이다. 여러 겹 덧셈집합의 (2)에 의해 $(-B)^{+k} = -\bigl(B^{+k}\bigr)$이고, 덧셈집합의 (3)의 (iii)에 의해 두 집합의 원소의 개수는 같다. (iii) (i)과 (ii)에서 $B = A$로 둔다.
:::

## 예시와 반례

:::example[두 배가 작은 정수의 집합]
$\mathbb{Z}$에서 $A = \{0, 1, 3\}$이면 $A + A = \{0, 1, 2, 3, 4, 6\}$이므로 $K = 2$로 둘 수 있습니다. (2)의 (iii)은 $|A^{+3}| \le 2^3 \cdot 3 = 24$를 줍니다. 실제로는 $A^{+3} = \{0, 1, \dots, 7, 9\}$의 원소가 $9$개입니다. 어림이 느슨하지만, $A$에 대해 $|A + A|$만 알아도 모든 $k$에서 쓸 수 있습니다.
:::

:::counterexample[부분집합을 고르지 않으면 깨지는 예]
(1)의 (i)에서 $X$를 $A$로 바꾸면 거짓일 수 있습니다. $\mathbb{Z}$에서 $A = \{0, 1, \dots, 49\} \cup \{100\}$, $B = \{0, 1, 3, 7\}$이라 합시다. $|A| = 51$입니다. $A + B = \{0, \dots, 56\} \cup \{100, 101, 103, 107\}$은 원소가 $61$개이므로 $K = \frac{61}{51}$로 둘 수 있습니다. $B^{+2} = \{0, 1, 2, 3, 4, 6, 7, 8, 10, 14\}$는 원소가 $10$개이고 $A + B^{+2}$는 $\{0, \dots, 63\}$과 $100 + B^{+2}$의 합집합이므로 원소가 $74$개입니다. 그런데 $K^2|A| = \frac{3721}{51} < 73$입니다. 떨어져 있는 점 $100$이 말썽을 부리는 부분이고, $X = \{0, \dots, 49\}$에서는 $|X + B^{+2}| = 64$, $K^2|X| > 71$로 부등식이 성립합니다.
:::

:::counterexample[B의 크기로 바꾼 어림]
(2)의 (i)의 오른쪽을 $K^k|B|$로 바꾸면 거짓일 수 있습니다. [[integers-modulo-n|법 7의 정수]]에서 $A = \mathbb{Z}_7$, $B = \{[0], [1], [3]\}$이면 $A + B = A$이므로 $K = 1$로 둘 수 있습니다. $B^{+2} = \{[0], [1], [2], [3], [4], [6]\}$은 원소가 $6$개여서 $|A| = 7$보다는 작지만 $|B| = 3$보다 큽니다.
:::

## 역사와 맥락

페트리디스의 논문(1–2쪽)에 따르면 덧셈집합의 크기에 관한 첫 어림들은 플뤼네케가 얻었고, 루자가 이 정리를 다시 발견해 더하기와 빼기를 섞은 집합으로 넓혔습니다. 두 사람의 증명은 그래프를 씁니다. 산더스의 글(8쪽)은 두 사람의 논증이 멩거 정리에 기대는 복잡한 것이었고, 페트리디스가 먼저 멩거 정리를 쓸 필요를 없앤 뒤 전혀 새로운 증명을 찾았다고 적습니다. 이 항목의 증명이 그 새로운 증명입니다.

## 확인 질문

:::check[$|A + B| = |A|$이면 (2)의 (i)은 $B$에 대해 무엇을 말하나요?]
$K = 1$이므로 모든 $k$에서 $|B^{+k}| \le |A|$입니다. $B$를 몇 번 더해도 크기가 $|A|$를 넘지 않습니다. $B$가 유한한 부분군의 잉여류 안에 들어 있을 때 일어나는 일과 맞습니다.
:::

:::check[$B$가 공집합이 아니면 (1)의 가정을 만족하는 $K$는 얼마 이상인가요?]
$1$ 이상입니다. 덧셈집합의 (4)에 의해 $|A| \le |A + B| \le K|A|$이고 $|A| > 0$이기 때문입니다. $B$가 공집합이면 $A + B = \emptyset$이므로 $K = 0$도 되고, 그때 (1)의 (i)은 $k = 0$에서 $|X| \le |X|$, $k \ge 1$에서 $0 \le 0$입니다.
:::
