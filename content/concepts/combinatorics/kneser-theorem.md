---
title: 크네저 정리
title_en: Kneser's Theorem
aliases: [크네저의 정리, 크네저의 덧셈정리, Kneser theorem, Kneser's theorem, Kneser's addition theorem]
kind: theorem
field: combinatorics
msc: ["11P70", "11B13", "20K01"]
level: undergrad
summary: 아벨군의 공집합이 아닌 유한 부분집합 A, B 와 덧셈집합의 안정자 K 에 대하여, 덧셈집합의 크기는 A + K 의 크기와 B + K 의 크기의 합에서 K 의 크기를 뺀 것 이상이다. DeVos 의 짧은 증명을 따라, 모든 아벨군을 한꺼번에 다루는 귀납법과 교집합, 합집합으로 증명한다.
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, well-ordering-principle, strong-induction, divisibility, number-groups, group, subgroup, left-coset, lagrange-theorem, quotient-group, canonical-homomorphism, sumset, stabilizer-of-a-set]
proof: full
sources:
  - ref: devos-kneser-theorem
    loc: "Theorem 1, p. 1; 증명은 p. 1–3"
    checked: original
    note: "진술 (1)과 증명의 줄기를 따랐다. 출처는 |A + B| + |A| 에 대한 귀납법을 쓰고, 안정자로 나눈 뒤 교집합과 합집합의 쌍에서 시작하는 부분집합 C 를 안정자가 가장 작게 고른다. 출처가 convergent 라 부르는 것을 이 항목의 증명에서는 좋은 부분집합이라 부른다. 귀납법의 명제가 모든 아벨군에 관한 것이라는 점, 새로 만든 합집합의 안정자가 새로 더한 조각의 안정자와 같다는 것, 귀납 가정을 쓸 때마다 귀납의 변수가 줄어드는 까닭, 부등식 셋의 계산을 풀어 적었다. (2)는 이 사이트가 (1)에서 이끌어 낸 것이다."
  - ref: afp-additive-combinatorics
    loc: "Kneser_Cauchy_Davenport_main_proofs.thy, 20–28행(Kneser), 805–809행(Kneser_strict)"
    checked: original
    note: "같은 논문의 증명을 형식화한 것이고, 귀납법의 명제에 군도 변수로 넣는다. Kneser_strict 는 덧셈집합의 크기가 두 집합의 크기의 합보다 작으면 등호라는 진술이며, (2)의 (ii)에서 괄호 안의 경우이다."
  - ref: bajnok-additive-combinatorics-menu
    loc: "Proof of Theorem D.9 안의 Kneser's Theorem, p. 398"
    checked: original
    note: "유한 아벨군에서 한 집합을 h 번 더한 꼴로 증명 없이 적는다. h = 2 이면 이 항목의 (1)에서 두 집합이 같은 경우이다."
  - ref: sanders-structure-of-set-addition
    loc: "1. Introduction, p. 2"
    checked: original
    note: "배증이 2 보다 작은 집합을 더 정밀하게 기술하는 정리로 크네저 정리를 든다. 진술은 적지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 아벨군이고 $A$, $B$가 $G$의 공집합이 아닌 유한 부분집합이라 하자. $G$는 무한군이어도 된다. 덧셈집합은 [[sumset|덧셈집합]]의 것이다. [[stabilizer-of-a-set|집합의 안정자]]
$$
K = \operatorname{Stab}(A + B)
$$
는 $G$의 유한 [[subgroup|부분군]]이다. 다음이 성립한다.

1. (크네저 정리)
   $$
   \begin{aligned}
   &|A + B| \\
   &\quad \ge |A + K| + |B + K| - |K|
   \end{aligned}
   $$
2. (다른 꼴)
   - (i) $|A + B| \ge |A| + |B| - |K|$이다.
   - (ii) $|A + B| < |A + K| + |B + K|$이면 (1)에서 등호가 성립한다. 특히 $|A + B| < |A| + |B|$이면 등호가 성립한다.
   - (iii) $\pi : G \to G/K$가 [[canonical-homomorphism|표준 준동형]]이면, [[quotient-group|몫군]] $G/K$에서 $\operatorname{Stab}(\pi(A) + \pi(B)) = \{0\}$이고 $|\pi(A) + \pi(B)| \ge |\pi(A)| + |\pi(B)| - 1$이다.
:::

:::english
Let $G$ be an abelian group written additively and let $A$, $B$ be nonempty finite subsets of $G$. The group $G$ may be infinite. Sumsets are as in the entry on sumsets. The stabilizer
$$
K = \operatorname{Stab}(A + B)
$$
is a finite subgroup of $G$. The following hold.

1. (Kneser's theorem)
   $$
   \begin{aligned}
   &|A + B| \\
   &\quad \ge |A + K| + |B + K| - |K|
   \end{aligned}
   $$
2. (Other forms)
   - (i) $|A + B| \ge |A| + |B| - |K|$.
   - (ii) If $|A + B| < |A + K| + |B + K|$, then equality holds in (1). In particular, equality holds if $|A + B| < |A| + |B|$.
   - (iii) If $\pi : G \to G/K$ is the canonical homomorphism, then in the quotient group $G/K$ we have $\operatorname{Stab}(\pi(A) + \pi(B)) = \{0\}$ and $|\pi(A) + \pi(B)| \ge |\pi(A)| + |\pi(B)| - 1$.
:::

## 직관

코시–대븐포트 정리의 하한 $|A| + |B| - 1$은 법이 소수가 아니면 깨질 수 있습니다. 부분군이 있으면 그 잉여류끼리 더해도 커지지 않기 때문입니다. 크네저 정리는 깨지는 까닭이 그것뿐이라고 말합니다. $A + B$를 그대로 두는 평행이동을 모은 부분군이 $K$이고, $K$의 잉여류 하나를 점 하나로 보면 $|A| + |B| - 1$이라는 하한이 되살아납니다. (2)의 (iii)이 그 말이고, (1)은 그 부등식의 양쪽에 $|K|$를 곱한 것입니다.

증명은 $A$, $B$를 교집합 $A \cap B$와 합집합 $A \cup B$로 바꾸는 데서 시작합니다. 크기의 합은 그대로이고 덧셈집합은 $A + B$를 벗어나지 않으므로, 작은 쌍에서 얻은 하한이 $A + B$에도 쓸모가 있습니다. 다만 작은 쌍의 덧셈집합은 $A + B$보다 큰 안정자를 가질 수 있어서 하한이 약합니다. 그래서 $A + B$ 안의 원소를 조금씩 더 넣어 안정자를 줄여 갑니다. 더는 줄일 수 없는데도 안정자가 $\{0\}$이 아니라고 하면, 잉여류 두 개 안에서 원소를 센 것이 서로 맞지 않습니다.

## 증명

:::idea
$|A + B| + |A|$에 대한 강한 귀납법을 씁니다. 안정자가 $\{0\}$이 아니면 몫군으로 내려가고, $\{0\}$이면 $A + B$의 부분집합 가운데 하한이 좋고 안정자가 가장 작은 것을 골라 그 안정자가 $\{0\}$임을 보입니다.
:::

:::hint
$K \ne \{0\}$이면 $G/K$에서 덧셈집합의 크기는 얼마로 줄어드나요?
:::

:::hint
$K = \{0\}$이고 $|A| \ge 2$이면, $B$를 옮겨서 $A \cap B$가 공집합도 $A$도 아니게 할 수 있습니다.
:::

:::hint
$H$의 잉여류들의 합집합 $C$에, $H$의 다른 잉여류 하나의 일부만 채우는 집합 $D$를 합치면 안정자는 무엇이 되나요?
:::

:::proof
**(1)** 정수 $n \ge 2$에 대하여 $\mathcal{S}_n$을 다음 명제라 하자.

"모든 아벨군 $G$와, $|A + B| + |A| = n$인 $G$의 공집합이 아닌 모든 유한 부분집합 $A$, $B$에 대하여 (1)이 성립한다."

$|A + B| \ge 1$이고 $|A| \ge 1$이므로 모든 쌍은 어떤 $n \ge 2$에서 $\mathcal{S}_n$에 든다. $\mathcal{S}_n$을 $n$에 대한 [[strong-induction|강한 귀납법]]으로 증명한다. 명제 하나가 모든 아벨군을 한꺼번에 말하므로, $G$에 관한 것을 보일 때 귀납 가정을 $G$의 몫군의 부분집합에 써도 된다. $n \ge 2$이고 $2 \le m < n$인 모든 $m$에서 $\mathcal{S}_m$이 참이라 하고, $|A + B| + |A| = n$이라 하자. "더 작은 쌍"은 이 합이 $n$보다 작은 쌍을 뜻한다.

**1단계. $K \ne \{0\}$인 경우.** $\pi : G \to G/K$가 표준 준동형이라 하자. $\pi(A) + \pi(B) = \pi(A + B)$이다. 집합의 안정자의 (4)의 (iii)에 의해 $|A + B| = |K| \cdot |\pi(A) + \pi(B)|$이고, $|K| \ge 2$이므로 $|\pi(A) + \pi(B)| < |A + B|$이다. $|\pi(A)| \le |A|$이므로 $(\pi(A), \pi(B))$는 $G/K$에서 더 작은 쌍이다. 집합의 안정자의 (4)의 (ii)에 의해 $\pi(A) + \pi(B)$의 안정자는 $\{0\}$이므로 귀납 가정은
$$
\begin{aligned}
&|\pi(A) + \pi(B)| \\
&\quad \ge |\pi(A)| + |\pi(B)| - 1
\end{aligned}
$$
이다. 양쪽에 $|K|$를 곱하고 $|K| \cdot |\pi(A)| = |A + K|$, $|K| \cdot |\pi(B)| = |B + K|$를 쓰면([[sumset|덧셈집합]]의 (8)의 (ii)) (1)을 얻는다.

**2단계. $K = \{0\}$인 경우의 준비.** 보일 것은 $|A + B| \ge |A| + |B| - 1$이다. $|A| = 1$이면 $|A + B| = |B|$이므로 성립한다. $|A| \ge 2$라 하고 서로 다른 $a, a' \in A$를 잡는다. $\operatorname{Stab}(B) \subseteq \operatorname{Stab}(A + B) = \{0\}$이므로(집합의 안정자의 (2)의 (ii)) $a' - a \notin \operatorname{Stab}(B)$이고, 같은 항목의 (1)의 (iv)에 의해 $(a' - a) + b \notin B$인 $b \in B$가 있다. $B$를 $(a - b) + B$로 바꾼다. $A + B$도 같은 원소만큼 옮겨지므로 $|A|$, $|B|$, $|A + B|$와 $A + B$의 안정자는 바뀌지 않는다. 바꾼 뒤에는 $a = (a - b) + b \in B$이고, $a' = (a - b) + ((a' - a) + b)$이므로 $a' \notin B$이다. 이제
$$
I = A \cap B, \qquad U = A \cup B
$$
라 하면 $a \in I$이고 $a' \notin I$이므로 $1 \le |I| < |A|$이고, $|I| + |U| = |A| + |B|$이다([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)). 또 $I + U \subseteq A + B$이다. $x \in I$, $u \in U$일 때 $u \in A$이면 $x \in B$로, $u \in B$이면 $x \in A$로 보면 되기 때문이다.

**3단계. 좋은 부분집합.** $A + B$의 공집합이 아닌 부분집합 $C$가 **좋다**는 것을, $H = \operatorname{Stab}(C)$일 때
$$
|C| + |H| \ge |I| + |U + H|
$$
라는 것으로 정한다. $C_0 = I + U$는 좋다. $|I + U| + |I| < |A + B| + |A| = n$이므로 $(I, U)$는 더 작은 쌍이고, $H_0 = \operatorname{Stab}(C_0)$이라 하면 귀납 가정에 의해 $|C_0| + |H_0| \ge |I + H_0| + |U + H_0| \ge |I| + |U + H_0|$이기 때문이다.

안정자가 $\{0\}$인 좋은 부분집합 $C$가 있으면
$$
\begin{aligned}
|A + B| \ge |C| &\ge |I| + |U| - 1 \\
&= |A| + |B| - 1
\end{aligned}
$$
이므로 증명이 끝난다. 이제부터 그런 좋은 부분집합이 없다고 가정하고 모순을 이끌어 낸다. 좋은 부분집합의 안정자의 크기는 자연수이므로, [[well-ordering-principle|정렬 원리]]의 2에 의해 $|\operatorname{Stab}(C)|$가 가장 작은 좋은 부분집합 $C$가 있다. $H = \operatorname{Stab}(C)$라 하면 $|H| \ge 2$이다. 그리고

(★) $A + B$의 공집합이 아닌 부분집합 가운데 안정자의 크기가 $|H|$보다 작은 것은 좋지 않다.

**4단계. 일부만 찬 잉여류.** $\operatorname{Stab}(A + B) = \{0\}$이므로 $A + B$는 $H$의 잉여류들의 합집합이 아니다(집합의 안정자의 (1)의 (ii)). 따라서 $a + b + H \not\subseteq A + B$인 $a \in A$, $b \in B$가 있다. 이 $a$, $b$를 고정한다(2단계의 $a$, $b$와는 상관없다).
$$
\begin{aligned}
A_1 &= A \cap (a + H), \\
B_1 &= B \cap (b + H), \\
A_2 &= A \cap (b + H), \\
B_2 &= B \cap (a + H)
\end{aligned}
$$
라 하자. $a \in A_1$, $b \in B_1$이므로 $A_1$과 $B_1$은 공집합이 아니다. $A_2$, $B_2$는 아직 공집합일 수 있다.

$i \in \{1, 2\}$이고 $A_i$, $B_i$가 모두 공집합이 아니라 하자. $D_i = A_i + B_i$, $H_i = \operatorname{Stab}(D_i)$, $C_i = C \cup D_i$라 하자.

- $D_i$는 잉여류 $a + b + H$와 $A + B$의 부분집합이고 공집합이 아니며, $a + b + H \not\subseteq A + B$이므로 $a + b + H$ 전체가 아니다.
- $H_i$는 $H$에 들어 있고 $H$와 다르다. $h \in H_i$이고 $x \in D_i$이면 $x$와 $h + x$가 모두 $a + b + H$에 있으므로 $h \in H$이다. $H_i = H$이면 $D_i$가 $H$의 잉여류들의 합집합이 되어 $D_i = a + b + H$이므로 모순이다.
- $C \cap (a + b + H) = \emptyset$이다. $C$는 $H$의 잉여류들의 합집합이므로 만나면 $a + b + H \subseteq C \subseteq A + B$가 되기 때문이다. 따라서 $|C_i| = |C| + |D_i|$이다.
- $\operatorname{Stab}(C_i) = H_i$이다. $H_i$의 원소는 $C$와 $D_i$를 각각 그대로 두므로 $C_i$도 그대로 둔다. 거꾸로 $g + C_i = C_i$라 하자. $H$의 잉여류 가운데 $C_i$와 만나지만 $C_i$에 들어 있지는 않은 것은 $a + b + H$ 하나뿐이다. $g$만큼 옮기면 $H$의 잉여류는 $H$의 잉여류로 가고 $C_i$는 그대로이므로, $a + b + H$는 다시 그런 잉여류, 곧 자기 자신으로 간다. 따라서 $g + D_i = g + (C_i \cap (a + b + H)) = C_i \cap (a + b + H) = D_i$이고 $g \in H_i$이다.

$|H_i| < |H|$이고 $C_i \subseteq A + B$이므로 (★)에 의해 $C_i$는 좋지 않다. 곧
$$
|C| + |D_i| + |H_i| < |I| + |U + H_i|
$$
이다. $C$가 좋다는 부등식 $|C| + |H| \ge |I| + |U + H|$와 견주면
$$
\begin{aligned}
&|U + H| - |U + H_i| \\
&\quad < |H| - |D_i| - |H_i|
\end{aligned}
$$
이다. 한편 $C$는 $H$의 잉여류를 적어도 하나 품으므로 $|D_i| < |H| \le |C| \le |A + B|$이고 $|A_i| \le |A|$이다. 따라서 $(A_i, B_i)$는 더 작은 쌍이고, 귀납 가정에 의해
$$
\begin{aligned}
&|D_i| \\
&\quad \ge |A_i + H_i| + |B_i + H_i| - |H_i|
\end{aligned}
$$
이다. 두 부등식을 합치면 다음을 얻는다.

(가) $A_i$, $B_i$가 모두 공집합이 아니면
$$
\begin{aligned}
&|U + H| - |U + H_i| \\
&\quad < |H| - |A_i + H_i| - |B_i + H_i|
\end{aligned}
$$

**5단계. $A_2$, $B_2$는 공집합이 아니고 $a + H \ne b + H$이다.** $H_1 \subseteq H$이므로 $U + H_1 \subseteq U + H$이고, $H$의 잉여류 $E$마다 $(U + H_1) \cap E = (U \cap E) + H_1$이다. 따라서 $E \subseteq U + H$이면
$$
\begin{aligned}
&|U + H| - |U + H_1| \\
&\quad \ge |H| - |(U \cap E) + H_1|
\end{aligned}
$$
이다. $a \in A$, $b \in B$이므로 $a + H$와 $b + H$는 $U + H$에 들어 있다. $U \cap (a + H) = A_1 \cup B_2$이고 $U \cap (b + H) = A_2 \cup B_1$이다.

- $B_2 = \emptyset$이면 $E = a + H$로 두어 왼쪽이 $|H| - |A_1 + H_1|$ 이상이다. $|B_1 + H_1| > 0$이므로 $i = 1$인 (가)에 모순이다.
- $A_2 = \emptyset$이면 $E = b + H$로 두어 왼쪽이 $|H| - |B_1 + H_1|$ 이상이다. $|A_1 + H_1| > 0$이므로 역시 모순이다.
- $a + H = b + H$이면 $B_2 = B_1$이고 $E = a + H$로 두어 왼쪽이 $|H| - |A_1 + H_1| - |B_1 + H_1|$ 이상이므로 모순이다.

그러므로 (가)는 $i = 1$과 $i = 2$에서 모두 성립하고, $a + H$와 $b + H$는 서로소이다.

**6단계. 마지막 셈.** $i \in \{1, 2\}$라 하자. (가)의 왼쪽은 $0$ 이상이므로 오른쪽은 양수이다. $H_i$는 $H$의 부분군이므로 $|H|$는 $|H_i|$의 배수이고([[lagrange-theorem|라그랑주 정리]]의 (1)), $|A_i + H_i|$와 $|B_i + H_i|$도 그렇다. 양수인 $|H_i|$의 배수는 $|H_i|$ 이상이므로 다음이 성립한다.

(나) $|H| \ge |A_i| + |B_i| + |H_i|$

다음으로 $S = (a + H) - U$, $T = (b + H) - U$라 하자(차집합이다). $S$와 $T$는 서로소이고 $U + H$에 들어 있으며 $U$와 만나지 않으므로 $|U + H| \ge |U| + |S| + |T|$이다. $A + B$의 안정자는 $\{0\}$이고 $|H| \ge 2$이므로 (★)에 의해 $A + B$는 좋지 않다. 곧 $|A + B| + 1 < |I| + |U|$이다. 또 $C$와 $D_i$는 $A + B$의 서로소인 부분집합이므로 $|C| \le |A + B| - |D_i|$이다. $C$가 좋다는 부등식에서 시작하면
$$
\begin{aligned}
|H| &\ge |U + H| + |I| - |C| \\
&\ge |S| + |T| + |U| + |I| \\
&\qquad - |A + B| + |D_i| \\
&> |S| + |T| + |D_i|
\end{aligned}
$$
이다. 4단계에서 얻은 $|D_i| \ge |A_i| + |B_i| - |H_i|$를 넣으면 다음이 성립한다.

(다) $|H| > |S| + |T| + |A_i| + |B_i| - |H_i|$

$i = 1, 2$의 (나)와 (다) 네 부등식을 모두 더하고 $2$로 나누면
$$
\begin{aligned}
2|H| &> |S| + |A_1| + |B_2| \\
&\quad + |T| + |A_2| + |B_1|
\end{aligned}
$$
이다. 그런데 $a + H = S \cup A_1 \cup B_2$이고 $b + H = T \cup A_2 \cup B_1$이므로 오른쪽은 $|a + H| + |b + H| = 2|H|$ 이상이다. 이것은 모순이다. 따라서 안정자가 $\{0\}$인 좋은 부분집합이 있고, $\mathcal{S}_n$이 증명되었다.

**(2)** (i) $0 \in K$이므로 $A \subseteq A + K$, $B \subseteq B + K$이고, (1)에서 따라 나온다. (ii) $A + B = (A + B) + K$이므로 $|A + B|$, $|A + K|$, $|B + K|$는 모두 $|K|$의 배수이다(덧셈집합의 (8)의 (ii)). $|A + B| < |A + K| + |B + K|$이면 두 배수의 차는 적어도 $|K|$이므로 $|A + B| \le |A + K| + |B + K| - |K|$이고, (1)과 합치면 등호이다. $|A| + |B| \le |A + K| + |B + K|$이므로 $|A + B| < |A| + |B|$이면 이 조건이 성립한다. (iii) 안정자가 $\{0\}$이라는 것은 집합의 안정자의 (4)의 (ii)이다. (1)의 양쪽을 $|K|$로 나누면 1단계에서 쓴 세 등식에 의해 부등식을 얻는다.
:::

## 예시와 반례

:::example[법 12에서 등호가 되는 쌍]
$\mathbb{Z}_{12}$에서 $A = \{[0], [1], [4], [5], [8]\}$, $B = \{[0], [1], [4], [5], [8], [9]\}$라 합시다. $K = \{[0], [4], [8]\}$이면 $B = K \cup ([1] + K)$이고, $A + B$는 세 잉여류 $K$, $[1] + K$, $[2] + K$의 합집합이어서 원소가 $9$개입니다. 이것은 $|A| + |B| - 1 = 10$보다 작습니다. $A + B$의 안정자가 $K$이고 $|A + K| + |B + K| - |K| = 6 + 6 - 3 = 9$이므로 (1)에서 등호가 성립합니다. $|A + B| < |A| + |B|$이므로 (2)의 (ii)가 말하는 대로입니다.
:::

:::example[안정자가 자명해도 부분군이 보이는 경우]
$\mathbb{Z} \times \mathbb{Z}_2$에서 $A = \{(0, [0]), (0, [1]), (1, [0])\}$이라 합시다. $A + A$는 첫 성분이 $0$인 두 원소, $1$인 두 원소와 $(2, [0])$으로 이루어져 원소가 $5$개입니다. $A + A$의 안정자는 유한 부분군이므로 $\{(0, [0]), (0, [1])\}$에 들어 있고, 첫 성분이 $2$인 원소가 하나뿐이므로 $(0, [1])$은 안정자에 없습니다. 따라서 안정자는 $\{0\}$이고, (1)은 $5 \ge 3 + 3 - 1$로 등호입니다. 무한군에서도 정리는 그대로 성립합니다.
:::

:::counterexample[안정자의 크기 대신 1을 뺀 부등식]
$\mathbb{Z}_4$에서 $A = B = \{[0], [2]\}$이면 $A + B = \{[0], [2]\}$이고 $|A + B| = 2 < 2 + 2 - 1$입니다. (2)의 (i)에서 $|K|$를 $1$로 바꿀 수 없습니다. 여기서 $K = \{[0], [2]\}$이고 $2 + 2 - 2 = 2$이므로 (1)은 등호로 성립합니다.
:::

:::counterexample[등호가 아닌 경우]
$\mathbb{Z}$에서 $A = B = \{0, 1, 3\}$이면 $A + B = \{0, 1, 2, 3, 4, 6\}$이고 $K = \{0\}$입니다. $6 > 3 + 3 - 1$이므로 (1)은 등호가 아닙니다. $|A + B| = |A| + |B|$여서 (2)의 (ii)의 조건은 성립하지 않습니다.
:::

## 확인 질문

:::check[$G = \mathbb{Z}_p$이고 $p$가 소수이면 크네저 정리는 무엇이 되나요?]
$\mathbb{Z}_p$의 부분군은 $\{[0]\}$과 $\mathbb{Z}_p$뿐입니다. $K = \mathbb{Z}_p$이면 $A + B = \mathbb{Z}_p$이고, $K = \{[0]\}$이면 $|A + B| \ge |A| + |B| - 1$입니다. 합치면 $|A + B| \ge \min\{p, |A| + |B| - 1\}$로 코시–대븐포트 정리입니다.
:::

:::check[증명의 1단계에서 귀납 가정을 $G$가 아닌 $G/K$에 써도 되는 까닭은 무엇인가요?]
귀납법의 명제 $\mathcal{S}_n$이 처음부터 모든 아벨군에 관한 명제이기 때문입니다. 군 $G$를 고정하고 그 부분집합만 다루는 명제로 귀납법을 시작했다면 몫군에는 쓸 수 없습니다. 줄어드는 것은 군의 크기가 아니라 $|A + B| + |A|$이므로 $G$가 무한군이어도 됩니다.
:::
