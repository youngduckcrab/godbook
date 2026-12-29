---
title: 여러 겹 덧셈집합
title_en: Iterated Sumsets
aliases: [k겹 덧셈집합, 여러 집합의 덧셈집합, k-fold sumset, h-fold sumset, iterated sumset]
kind: definition
field: combinatorics
msc: ["11B13", "11P70"]
level: undergrad
summary: 여러 집합에서 원소를 하나씩 골라 더한 것 전체의 집합을 정의하고, 같은 집합 A 를 k 번 더한 집합과 거기서 다시 A 를 l 번 뺀 집합의 계산 법칙, 포함 관계, 크기의 어림을 증명한다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, mathematical-induction, number-groups, group, group-homomorphism, subgroup, power-in-a-group, laws-of-exponents, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, counting-by-fibres, multiset, number-of-multisets, binomial-coefficient, integers-modulo-n, sumset]
sources:
  - ref: bajnok-additive-combinatorics-menu
    loc: "3.6 Sumsets, p. 47; Proposition 3.2, p. 51; A.1.1 Fixed number of terms, pp. 108–109 (Proposition A.2, Proposition A.3, p. 109); Proof of Theorem D.8, p. 398"
    checked: original
    note: "출처는 A 의 원소 h 개(되풀이를 허락한다)의 합 전체의 집합을 h-fold sumset 이라 하고 hA 로 쓴다. 이 사이트는 정수의 배와 겹치지 않도록 A^{+k} 로 쓴다. Proposition 3.2 는 평행이동해도 h 겹 덧셈집합의 크기가 그대로라는 것이고 이 항목의 (3)의 (i)에서 나온다. Proposition A.3 은 유한 아벨군에서 h 겹 덧셈집합의 크기가 군의 위수와 이항계수 C(m + h − 1, h) 가운데 작은 것 이하라는 것이고, (6)은 그 이항계수 쪽의 어림을 아무 아벨군에서 적은 것이다. 확인 질문 '원소가 둘인 집합을 되풀이해 더하면 언제 전체가 될까요?'의 계산은 p. 108 에서 h{0, a} = {0, a, 2a, …, ha} 의 크기를 a 의 위수와 h + 1 가운데 작은 것으로 셈하는 것과 같은 발상이다. p. 398 은 (k − 1) 겹의 크기가 k 겹의 크기 이하라는 것을 A 의 원소 하나를 더해 보이며, (4)의 (iii)의 앞 부등식을 한 걸음씩 얻는 것과 같다."
  - ref: afp-additive-combinatorics
    loc: "Pluennecke_Ruzsa_Inequality.thy:208–241 (sumset_iterated), 302 (minusset_iterated_minusset)"
    checked: original
    note: "형식 정의는 0 겹이 {0} 이고 (k + 1) 겹이 A 와 k 겹의 덧셈집합이라는 재귀이다. 이 항목은 원소의 열의 합으로 정의하고 그 재귀식을 (1)로 증명한다. 302줄은 −A 의 k 겹이 A^{+k} 의 −1 배라는 것이다."
  - ref: green-ruzsa-freiman-theorem
    loc: "1. Introduction 의 Notation and Tools, p. 4"
    checked: original
    note: "아벨군의 부분집합 A 와 0 이상인 정수 k, l 에 대하여 A 의 원소 k 개의 합에서 A 의 원소 l 개의 합을 뺀 것 전체의 집합을 kA − lA 로 쓴다. 이 항목의 A^{+k,−l} 이다."
  - ref: sanders-structure-of-set-addition
    loc: "5. Relative polynomial growth, p. 12"
    checked: original
    note: "아벨군에서 |(n − 1)T| 가 이항계수 C(|T| + n − 2, |T| − 1) 이하라고 적는다. (6)에서 k = n − 1 인 경우이다. 증명은 적지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 아벨군이라 하자. 덧셈집합 $A + B$, $-A$, 평행이동 $x + A$는 [[sumset|덧셈집합]]의 것이다. $G$의 원소의 길이 $k \ge 0$인 열의 합 $a_1 + \cdots + a_k$와 빈 합 $0$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이고, 정수배 $n \cdot x$는 [[power-in-a-group|군의 거듭제곱]]의 (4)의 것이다. 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다.

**여러 집합의 덧셈집합.** $k$가 $0$ 이상인 정수이고 $A_1, \dots, A_k$가 $G$의 부분집합의 길이 $k$인 열일 때
$$
\begin{aligned}
&A_1 + \cdots + A_k \\
&\quad = \{a_1 + \cdots + a_k : a_1, \dots, a_k\text{는} \\
&\qquad G\text{의 원소의 열이고} \\
&\qquad \text{모든 } i \text{에서 } a_i \in A_i\}
\end{aligned}
$$
로 정한다. $k = 0$이면 이 집합은 $\{0\}$이고, $k = 1$이면 $A_1$이며, $k = 2$이면 두 집합의 덧셈집합이다.

**여러 겹 덧셈집합.** $A$가 $G$의 부분집합이고 $k$, $l$이 $0$ 이상인 정수일 때, 모든 항이 $A$인 길이 $k$인 열의 덧셈집합을 $A$의 **$k$겹 덧셈집합**($k$-fold sumset)이라 하고 $A^{+k}$로 쓴다. 또
$$
A^{+k,-l} = A^{+k} + \bigl(-A^{+l}\bigr)
$$
로 쓴다. 곧 $A^{+k}$는 $A$의 원소 $k$개(같은 것을 되풀이해도 된다)의 합 전체의 집합이고, $A^{+k,-l}$은 그런 합에서 $A$의 원소 $l$개의 합을 뺀 것 전체의 집합이다. $A^{+0} = \{0\}$, $A^{+1} = A$, $A^{+2} = A + A$이고 $A^{+k,-0} = A^{+k}$, $A^{+1,-1} = A + (-A)$이다. 위첨자 $+k$는 거듭제곱이 아니다.

다음이 성립한다. 아래에서 $A$, $B$는 $G$의 부분집합, $x \in G$이고 $k$, $l$, $k'$, $l'$은 $0$ 이상인 정수이다.

1. (여러 집합) $A_1, \dots, A_{k+1}$이 $G$의 부분집합의 열이면
   $$
   \begin{aligned}
   &A_1 + \cdots + A_{k+1} \\
   &\quad = (A_1 + \cdots + A_k) + A_{k+1}
   \end{aligned}
   $$
   이다. 따라서 $A_i$가 모두 유한집합이면 $A_1 + \cdots + A_k$도 유한집합이고, $A_i$가 모두 공집합이 아니면 $A_1 + \cdots + A_k$도 공집합이 아니다. 특히 $A^{+(k+1)} = A^{+k} + A$이고, $A$가 유한집합이면 $A^{+k}$와 $A^{+k,-l}$은 유한집합이며, $A \ne \emptyset$이면 $A^{+k}$와 $A^{+k,-l}$은 공집합이 아니다.
2. (계산 법칙) $A^{+k} + A^{+l} = A^{+(k+l)}$, $(A^{+k})^{+l} = A^{+kl}$, $(-A)^{+k} = -\bigl(A^{+k}\bigr)$, $(A + B)^{+k} = A^{+k} + B^{+k}$이다.
3. (평행이동, 준동형, 부분군)
   - (i) $(x + A)^{+k} = k \cdot x + A^{+k}$이고 $(x + A)^{+k,-l} = (k - l) \cdot x + A^{+k,-l}$이다. 따라서 $A$가 유한집합이면 $x + A$와 $A$에서 만든 이 집합들의 원소의 개수는 각각 같다.
   - (ii) $G'$이 덧셈 표기로 쓰는 아벨군이고 $\varphi : G \to G'$이 [[group-homomorphism|군 준동형]]이면 $\varphi(A^{+k}) = \varphi(A)^{+k}$이고 $\varphi(A^{+k,-l}) = \varphi(A)^{+k,-l}$이다.
   - (iii) $H$가 $G$의 [[subgroup|부분군]]이고 $A \subseteq H$이면 $A^{+k} \subseteq H$이고 $A^{+k,-l} \subseteq H$이다. $k \ge 1$이면 $H^{+k} = H$이다.
4. (포함과 크기)
   - (i) $A \subseteq B$이면 $A^{+k} \subseteq B^{+k}$이고 $A^{+k,-l} \subseteq B^{+k,-l}$이다.
   - (ii) $0 \in A$이고 $k \le k'$이면 $A^{+k} \subseteq A^{+k'}$이다.
   - (iii) $A$가 공집합이 아닌 유한집합이고 $k \le k'$, $l \le l'$이면 $|A^{+k}| \le |A^{+k'}|$이고 $|A^{+k,-l}| \le |A^{+k',-l'}|$이다.
5. (더하기와 빼기)
   - (i) $-\bigl(A^{+k,-l}\bigr) = A^{+l,-k}$이고 $A^{+k,-l} + A^{+k',-l'} = A^{+(k+k'),-(l+l')}$이다.
   - (ii) $A \ne \emptyset$이고 $n$이 $0$ 이상인 정수이면 $A^{+k,-l} \subseteq A^{+(k+n),-(l+n)}$이다. 특히 $0 \in A^{+n,-n}$이다.
   - (iii) $-\bigl(A^{+k,-k}\bigr) = A^{+k,-k}$이다. 곧 $g \in A^{+k,-k}$이면 $-g \in A^{+k,-k}$이다.
6. (이항계수로 누르기) $A$가 유한집합이고 $n = |A| \ge 1$이면 $|A^{+k}| \le C(n + k - 1, k)$이다.
:::

:::english
Let $G$ be an abelian group written additively. The sumset $A + B$, the set $-A$ and the translate $x + A$ are as in the entry on sumsets. The sum $a_1 + \cdots + a_k$ of a sequence of length $k \ge 0$ of elements of $G$ and the empty sum $0$ are as in the entry on finite sums in a ring, and the multiple $n \cdot x$ is as in (4) of the entry on powers in a group. The binomial coefficient $C(n, k)$ is as in its own entry.

**The sumset of several sets.** For an integer $k \ge 0$ and a sequence $A_1, \dots, A_k$ of length $k$ of subsets of $G$ put
$$
\begin{aligned}
&A_1 + \cdots + A_k \\
&\quad = \{a_1 + \cdots + a_k : a_1, \dots, a_k \text{ is a} \\
&\qquad \text{sequence of elements of } G \text{ with} \\
&\qquad a_i \in A_i \text{ for all } i\}.
\end{aligned}
$$
For $k = 0$ this set is $\{0\}$, for $k = 1$ it is $A_1$, and for $k = 2$ it is the sumset of two sets.

**Iterated sumsets.** For a subset $A$ of $G$ and integers $k, l \ge 0$, the sumset of the sequence of length $k$ all of whose terms are $A$ is called the **$k$-fold sumset** of $A$ and is written $A^{+k}$. We also write
$$
A^{+k,-l} = A^{+k} + \bigl(-A^{+l}\bigr).
$$
That is, $A^{+k}$ is the set of all sums of $k$ elements of $A$ (repetition allowed), and $A^{+k,-l}$ is the set of all differences of such a sum and a sum of $l$ elements of $A$. We have $A^{+0} = \{0\}$, $A^{+1} = A$, $A^{+2} = A + A$, and $A^{+k,-0} = A^{+k}$, $A^{+1,-1} = A + (-A)$. The superscript $+k$ is not a power.

The following hold. Below, $A$, $B$ are subsets of $G$, $x \in G$, and $k$, $l$, $k'$, $l'$ are integers $\ge 0$.

1. (Several sets) For a sequence $A_1, \dots, A_{k+1}$ of subsets of $G$,
   $$
   \begin{aligned}
   &A_1 + \cdots + A_{k+1} \\
   &\quad = (A_1 + \cdots + A_k) + A_{k+1}.
   \end{aligned}
   $$
   Hence if all $A_i$ are finite then so is $A_1 + \cdots + A_k$, and if no $A_i$ is empty then $A_1 + \cdots + A_k$ is not empty. In particular $A^{+(k+1)} = A^{+k} + A$; if $A$ is finite then $A^{+k}$ and $A^{+k,-l}$ are finite, and if $A \ne \emptyset$ then $A^{+k}$ and $A^{+k,-l}$ are not empty.
2. (Laws of computation) $A^{+k} + A^{+l} = A^{+(k+l)}$, $(A^{+k})^{+l} = A^{+kl}$, $(-A)^{+k} = -\bigl(A^{+k}\bigr)$ and $(A + B)^{+k} = A^{+k} + B^{+k}$.
3. (Translates, homomorphisms, subgroups)
   - (i) $(x + A)^{+k} = k \cdot x + A^{+k}$ and $(x + A)^{+k,-l} = (k - l) \cdot x + A^{+k,-l}$. Hence if $A$ is finite, these sets formed from $x + A$ and from $A$ have the same number of elements, respectively.
   - (ii) If $G'$ is an additively written abelian group and $\varphi : G \to G'$ is a group homomorphism, then $\varphi(A^{+k}) = \varphi(A)^{+k}$ and $\varphi(A^{+k,-l}) = \varphi(A)^{+k,-l}$.
   - (iii) If $H$ is a subgroup of $G$ and $A \subseteq H$, then $A^{+k} \subseteq H$ and $A^{+k,-l} \subseteq H$. If $k \ge 1$, then $H^{+k} = H$.
4. (Inclusion and size)
   - (i) If $A \subseteq B$, then $A^{+k} \subseteq B^{+k}$ and $A^{+k,-l} \subseteq B^{+k,-l}$.
   - (ii) If $0 \in A$ and $k \le k'$, then $A^{+k} \subseteq A^{+k'}$.
   - (iii) If $A$ is a nonempty finite set and $k \le k'$, $l \le l'$, then $|A^{+k}| \le |A^{+k'}|$ and $|A^{+k,-l}| \le |A^{+k',-l'}|$.
5. (Adding and subtracting)
   - (i) $-\bigl(A^{+k,-l}\bigr) = A^{+l,-k}$ and $A^{+k,-l} + A^{+k',-l'} = A^{+(k+k'),-(l+l')}$.
   - (ii) If $A \ne \emptyset$ and $n$ is an integer $\ge 0$, then $A^{+k,-l} \subseteq A^{+(k+n),-(l+n)}$. In particular $0 \in A^{+n,-n}$.
   - (iii) $-\bigl(A^{+k,-k}\bigr) = A^{+k,-k}$. That is, if $g \in A^{+k,-k}$ then $-g \in A^{+k,-k}$.
6. (Bound by a binomial coefficient) If $A$ is finite and $n = |A| \ge 1$, then $|A^{+k}| \le C(n + k - 1, k)$.
:::

## 직관

주사위를 $k$번 굴려 나온 눈을 더한다고 합시다. 눈의 집합이 $A = \{1, 2, 3, 4, 5, 6\}$이면 나올 수 있는 합 전체가 $A^{+k}$입니다. 같은 눈이 여러 번 나와도 되므로 $A$의 원소를 되풀이해 쓸 수 있습니다. $k = 2$이면 $2$부터 $12$까지의 $11$개입니다.

$A^{+k,-l}$은 주사위를 $k$번 굴려 얻은 점수에서 $l$번 굴려 얻은 점수를 뺀 것입니다. 더하기와 빼기를 섞어도 횟수만 세면 된다는 것이 (5)의 (i)입니다. (2)의 첫째 등식은 $k$번 굴린 뒤 $l$번 더 굴리는 것이 $k + l$번 굴리는 것과 같다는 말입니다.

굴리는 횟수를 늘려도 가능한 합의 개수는 줄지 않습니다((4)의 (iii)). 하지만 얼마나 빨리 느는지는 $A$의 생김새에 달려 있습니다. 더하는 순서는 합을 바꾸지 않으므로 합은 어느 원소를 몇 번 썼는지로 정해지고, 그 가짓수가 (6)의 이항계수입니다. 등차수열처럼 규칙적인 집합에서는 서로 다른 고르기가 같은 합을 많이 내므로 크기가 이보다 훨씬 작습니다.

위첨자에 $+$를 붙이는 까닭은 $k$를 앞에 놓은 $k \cdot x$가 원소의 정수배로 이미 쓰이기 때문입니다. 원소마다 $k$배한 것을 모은 집합은 $A^{+k}$와 다릅니다(아래의 반례).

## 성질의 증명

:::proof
**(1)** 열의 합의 끝항을 떼면 $a_1 + \cdots + a_{k+1} = (a_1 + \cdots + a_k) + a_{k+1}$이다([[finite-sums-in-a-ring|환의 유한 합]]의 (2)). $a_i \in A_i$인 열 전체에 걸쳐 두 쪽을 모으면 첫째 등식이다. $k = 0$이면 $\{0\} = A^{+0}$은 공집합이 아닌 유한집합이고, 덧셈집합의 (4)와 (1)의 (ii)에 의해 유한하다는 것과 공집합이 아니라는 것이 $k$에서 $k + 1$로 옮겨 가므로, [[mathematical-induction|수학적 귀납법]]에 의해 모든 $k$에서 성립한다. $A^{+k,-l}$에는 덧셈집합의 (3)의 (iii)과 (4), (1)의 (ii)를 한 번 더 쓴다.

**(2)** 모두 (1)의 $A^{+(k+1)} = A^{+k} + A$와 덧셈집합의 (1)을 써서 귀납법으로 보인다.

- 첫째 등식은 $l$에 대한 귀납법이다. $l = 0$이면 $A^{+k} + \{0\} = A^{+k}$이다. $l$에서 성립하면 $A^{+k} + A^{+(l+1)} = (A^{+k} + A^{+l}) + A = A^{+(k+l)} + A = A^{+(k+l+1)}$이다.
- 둘째 등식도 $l$에 대한 귀납법이다. $l = 0$이면 양쪽이 $\{0\}$이다. $l$에서 성립하면 $(A^{+k})^{+(l+1)} = A^{+kl} + A^{+k} = A^{+(kl+k)}$이고, 끝의 등호는 첫째 등식이다.
- 셋째 등식은 $k$에 대한 귀납법이다. $-\{0\} = \{0\}$이고, $k$에서 성립하면 $(-A)^{+(k+1)} = \bigl(-(A^{+k})\bigr) + (-A) = -(A^{+k} + A)$이다.
- 넷째 등식도 $k$에 대한 귀납법이다. $\{0\} + \{0\} = \{0\}$이고, $k$에서 성립하면 $(A + B)^{+(k+1)} = A^{+k} + B^{+k} + A + B = (A^{+k} + A) + (B^{+k} + B)$이다.

**(3)** (i) 첫째 등식은 $k$에 대한 귀납법이다. $k = 0$이면 $0 \cdot x = 0$이므로 양쪽이 $\{0\}$이다. $k$에서 성립하면 덧셈집합의 (3)의 (i)에 의해
$$
\begin{aligned}
&(x + A)^{+(k+1)} \\
&\quad = (k \cdot x + A^{+k}) + (x + A) \\
&\quad = (k \cdot x + x) + (A^{+k} + A)
\end{aligned}
$$
이고 $k \cdot x + x = (k + 1) \cdot x$이다([[laws-of-exponents|지수법칙]]의 (6)). 이어서 $-(l \cdot x + A^{+l}) = (-(l \cdot x)) + (-A^{+l})$이고 $k \cdot x + (-(l \cdot x)) = (k - l) \cdot x$이므로 덧셈집합의 (3)의 (i)에 의해 둘째 등식을 얻는다. 원소의 개수는 덧셈집합의 (3)의 (iii)에서 나온다.

(ii) $\varphi(\{0\}) = \{0\}$이고, 덧셈집합의 (5)에 의해 $\varphi(A^{+(k+1)}) = \varphi(A^{+k}) + \varphi(A)$이므로 $k$에 대한 귀납법으로 첫째 등식을 얻는다. 둘째 등식은 $\varphi(A^{+k} + (-A^{+l})) = \varphi(A^{+k}) + (-\varphi(A^{+l}))$에서 나온다.

(iii) $A \subseteq H$이면 $A$의 원소 $k$개의 합은 $H$에 속하고(환의 유한 합의 (8)), $H$는 뺄셈에 대해서도 닫혀 있다. $H^{+1} = H$이고 덧셈집합의 (8)의 (i)에 의해 $H + H = H$이므로 귀납법에 의해 $k \ge 1$이면 $H^{+k} = H$이다.

**(4)** (i) $B$의 원소의 열에 관한 정의에서 바로 나온다. $A$의 원소는 $B$의 원소이기 때문이다. 둘째 포함은 첫째 포함과 덧셈집합의 (2)의 (i)에서 나온다. (ii) $0 \in A$이면 $0 = 0 + \cdots + 0 \in A^{+(k'-k)}$이므로, (2)에 의해 $A^{+k} = A^{+k} + \{0\} \subseteq A^{+k} + A^{+(k'-k)} = A^{+k'}$이다. (iii) (5)의 (i)에 의해 $A^{+k',-l'} = A^{+k,-l} + A^{+(k'-k),-(l'-l)}$이고, 오른쪽의 두 집합은 (1)에 의해 공집합이 아닌 유한집합이다. 따라서 덧셈집합의 (4)에 의해 $|A^{+k,-l}| \le |A^{+k',-l'}|$이다. $l = l' = 0$으로 두면 첫째 부등식이다. (5)의 (i)의 증명은 이 항을 쓰지 않는다.

**(5)** (i) 덧셈집합의 (1)의 (iii)에 의해 $-\bigl(A^{+k} + (-A^{+l})\bigr) = (-A^{+k}) + A^{+l} = A^{+l,-k}$이다. 또 (2)의 첫째 등식과 덧셈집합의 (1)에 의해
$$
\begin{aligned}
&A^{+k,-l} + A^{+k',-l'} \\
&\quad = (A^{+k} + A^{+k'}) \\
&\qquad + \bigl(-(A^{+l} + A^{+l'})\bigr) \\
&\quad = A^{+(k+k'),-(l+l')}
\end{aligned}
$$
이다. (ii) (1)에 의해 $g \in A^{+n}$이 있고 $0 = g + (-g) \in A^{+n,-n}$이다. 따라서 $A^{+k,-l} = A^{+k,-l} + \{0\} \subseteq A^{+k,-l} + A^{+n,-n}$이고, 오른쪽은 (i)에 의해 $A^{+(k+n),-(l+n)}$이다. (iii) (i)에서 $l = k$로 둔다.

**(6)** $\mathcal{M}$을 $A$ 위의 [[multiset|중복집합]] 가운데 크기가 $k$인 것 전체의 집합이라 하자. [[number-of-multisets|중복집합의 개수]]의 (3)과 [[binomial-coefficient|이항계수]]의 (3)에 의해 $|\mathcal{M}| = C(k + n - 1, n - 1) = C(n + k - 1, k)$이다. $m \in \mathcal{M}$에 $s(m) = \sum_{a \in A} m(a) \cdot a \in G$를 대응시키자. 이 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

$g \in A^{+k}$라 하고 $g = a_1 + \cdots + a_k$($a_i \in A$)로 쓰자. $a \in A$마다 $I_a = \{i \in \{1, \dots, k\} : a_i = a\}$, $m(a) = |I_a|$로 두면, [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $m$의 크기는 $k$이므로 $m \in \mathcal{M}$이다. 방금 인용한 합의 (2)의 (i), (8), (4)의 (iii)에 의해
$$
g = \sum_{a \in A} \sum_{i \in I_a} a_i = \sum_{a \in A} m(a) \cdot a = s(m)
$$
이다. 따라서 $A^{+k}$는 상 $s(\mathcal{M})$의 부분집합이고, [[image-of-finite-set|유한집합의 상]]의 (1)과 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $|A^{+k}| \le |\mathcal{M}|$이다.
:::

## 예시와 반례

:::example[이항계수에 닿는 경우와 닿지 않는 경우]
$\mathbb{Z}$에서 $A = \{0, 1, 3\}$이라 합시다. $A^{+2} = \{0, 1, 2, 3, 4, 6\}$은 원소가 $6 = C(4, 2)$개여서 (6)의 등호가 성립합니다. $A^{+3} = \{0, 1, 2, 3, 4, 5, 6, 7, 9\}$는 원소가 $9$개이고 $C(5, 3) = 10$보다 하나 적습니다. $0 + 0 + 3$과 $1 + 1 + 1$이 같은 합을 내기 때문입니다.
:::

:::example[더하고 뺀 집합]
$\mathbb{Z}$에서 $A = \{1, 2\}$이면 $A^{+2} = \{2, 3, 4\}$이고 $A^{+2,-1} = \{2, 3, 4\} + \{-1, -2\} = \{0, 1, 2, 3\}$입니다. $A^{+1,-1} = \{-1, 0, 1\}$은 부호를 바꾸어도 그대로입니다((5)의 (iii)). $A = 1 + \{0, 1\}$이므로 (3)의 (i)로도 $A^{+2,-1} = 1 + \{0, 1\}^{+2,-1} = 1 + \{-1, 0, 1, 2\}$를 얻습니다.
:::

:::counterexample[원소마다 두 배 한 집합]
$\mathbb{Z}$에서 $A = \{0, 1\}$이면 $A^{+2} = \{0, 1, 2\}$이지만, 원소마다 $2$배 한 것을 모은 집합 $\{2 \cdot a : a \in A\}$는 $\{0, 2\}$입니다. $A^{+2}$에는 서로 다른 두 원소의 합도 들어 있습니다.
:::

:::counterexample[0이 없으면 포함 관계가 깨지는 예]
(4)의 (ii)에서 $0 \in A$라는 조건은 뺄 수 없습니다. $\mathbb{Z}$에서 $A = \{1\}$이면 $A^{+1} = \{1\}$이고 $A^{+2} = \{2\}$이므로 $A^{+1} \subseteq A^{+2}$가 아닙니다. 그래도 (4)의 (iii)대로 크기는 $1 \le 1$입니다.
:::

## 확인 질문

:::check[원소가 둘인 집합을 되풀이해 더하면 언제 전체가 될까요?]
$n \ge 2$이고 $\mathbb{Z}_n$에서 $A = \{[0], [1]\}$이라 합시다. $A^{+k} = \{[0], [1], \dots, [k]\}$이므로 $k \le n - 1$이면 원소가 $k + 1$개입니다. 따라서 $A^{+k} = \mathbb{Z}_n$이 되는 것은 정확히 $k \ge n - 1$일 때입니다.
:::

:::check[$A$가 공집합이면 $A^{+k}$는 무엇인가요?]
$A^{+0} = \{0\}$이고, $k \ge 1$이면 $A$에서 원소를 고를 수 없으므로 $A^{+k} = \emptyset$입니다. 원소의 개수가 $1$에서 $0$으로 줄어드므로, (4)의 (iii)에는 $A$가 공집합이 아니라는 조건이 있습니다.
:::
