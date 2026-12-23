---
title: 봉우리가 하나인 선호와 중위
title_en: Single-Peaked Preferences and Medians
aliases: [단봉 선호, 봉우리가 하나인 선호, 중위 투표자 정리, 중위 봉우리, 좁힌 정의역에서의 조작, single-peaked preferences, median voter theorem, median rule]
kind: theorem
field: game-theory
msc: ["91B14", "91B12"]
level: undergrad
summary: 대안이 한 줄로 놓여 있고 저마다 가장 좋은 대안에서 멀어질수록 덜 좋아하는 선호를 봉우리가 하나인 선호라 한다. 이런 선호만 있을 때 다수결 관계는 추이적이고, 투표자가 홀수이면 봉우리의 중위가 다른 모든 대안을 다수결로 이기며, 봉우리의 크기순으로 정해진 번째를 뽑는 규칙은 조작할 수 없다는 것을 증명한다. 투표자가 짝수일 때의 동점도 다룬다.
requires: [social-welfare-function, social-choice-function, gibbard-satterthwaite-theorem, partial-order, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, maximum-of-finite-set, mathematical-induction]
proof: full
sources:
  - ref: elkind-preference-restrictions
    loc: "3.1 Condorcet Winners, p.10–11; 3.2 Single-Peaked Preferences, Definition 4, p.12, Proposition 3.3, p.13, Proposition 3.4, Example 4, p.14, Corollary 3.5, p.14–15, Example 5, Example 6, p.15, Proposition 3.6, p.15–16, Example 7, p.16, Theorem 3.7 과 그 앞뒤, p.17, Counting, p.18"
    checked: original
    note: "Definition 4 가 봉우리가 하나인 선호의 정의이다. 출처는 대안을 늘어놓는 순서(axis)를 따로 두고, 이 항목은 대안을 정수로 두어 정수의 순서를 쓴다. (1)의 (i)은 Proposition 3.3 의 일부로, 출처는 'valley' 가 없다고 말한다. (1)의 (iii)의 개수와 귀납은 p.18 에 있다. (3)은 Proposition 3.4 와 그 뒤의 말이고, 출처는 투표자를 봉우리의 차례로 늘어놓아 증명한다. 이 항목은 늘어놓지 않고 봉우리가 x 이하인 투표자를 센다. (4)는 Corollary 3.5, p.15 의 짝수일 때의 말, Proposition 3.6 에 해당한다. 출처는 홀수일 때를 두 가지로 증명하고, 짝수일 때는 둘째 증명을 고치면 된다고 적는다. (5)는 Example 7 과 p.17 의 'order statistic' 에 관한 말이고, 출처는 홀수일 때의 중위를 예로 설명한다. 정의역을 좁혀 신고도 그 안에서만 한다는 것도 p.10 과 p.17 에 있다. 예시 '다수결 관계가 아무의 선호도 아닐 때' 는 네 대안과 세 투표자의 프로필인 Example 6 과 같은 발상이고, 반례 '투표자가 두 명일 때의 동점' 은 짝수일 때 동점을 넣은 다수결 관계가 추이적이 아닌 Example 5, 이기는 대안이 여럿인 Example 4 와 이어진다. p.18 은 축을 뒤집어도 봉우리가 하나라는 성질이 그대로라고 적고, 확인 질문 '대안을 큰 것부터 거꾸로 늘어놓으면 봉우리가 하나인 선호는 달라집니까?' 가 같은 물음이다. 대안을 지워도 그 성질이 남는다는 것도 p.18 끝에 있다."
  - ref: afp-games-and-social-choice
    loc: "thys/ArrowImpossibilityGS/Thys/GS.thy:13"
    checked: original
    note: "선호 전체 위의 manipulable 의 정의이다. (5)의 정의에서 정의역이 선호 전체일 때가 이것과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
선호, $\operatorname{Pref}(A)$, 목록, 프로필, 가장 좋은 대안, $I_p(x, y)$, 다수결 관계 $M_p$는 [[social-welfare-function|사회 선호 함수와 콩도르세의 예]]의 것이다. $N$은 자연수, $I = \{1, \dots, N\}$이다. 대안의 집합 $A$는 정수의 공집합이 아닌 유한집합이고, $<$, $\le$는 정수의 순서이다. 이 순서는 대안이 놓인 자리를 나타낼 뿐 누가 무엇을 좋아하는지와는 상관이 없다.

**봉우리가 하나인 선호.** $\succ \, \in \operatorname{Pref}(A)$의 $A$에서 가장 좋은 대안을 $\succ$의 **봉우리**(peak)라 하고 $\operatorname{pk}(\succ)$로 쓴다. $t = \operatorname{pk}(\succ)$일 때, $\succ$의 **봉우리가 하나이다**(single-peaked)라는 것은 정확히, $y < x \le t$이거나 $t \le x < y$인 모든 $x, y \in A$에서 $x \succ y$라는 뜻이다. 이런 선호 전체의 집합을 $\operatorname{Uni}(A)$로 쓴다.

**크기순으로 $k$번째 봉우리.** $\operatorname{Uni}(A)^N$은 모든 값이 $\operatorname{Uni}(A)$에 드는 프로필 전체의 집합이다. $p \in \operatorname{Uni}(A)^N$이고 $x \in A$일 때 $\Lambda_p(x) = \{i \in I : \operatorname{pk}(p(i)) \le x\}$로 둔다. $k \in I$에 대하여 $|\Lambda_p(x)| \ge k$인 가장 작은 $x \in A$를 $\mu_k(p)$로 쓴다. $x = \max A$이면 $|\Lambda_p(x)| = N \ge k$이므로 그런 $x$가 있다. $N = 2k - 1$이면 $\mu_k(p)$를 $p$의 **중위 봉우리**(median peak)라 한다.

**좁힌 정의역에서의 조작.** $\mathcal{D}$가 $\operatorname{Pref}(A)$의 공집합이 아닌 부분집합이고 $\mathcal{D}^N$이 모든 값이 $\mathcal{D}$에 드는 프로필 전체의 집합이라 하자. 함수 $f : \mathcal{D}^N \to A$가 **$\mathcal{D}$에서 조작할 수 없다**는 것은 정확히,
$$
f(L, p_{-i}) \succ_i^p f(p)
$$
인 $p \in \mathcal{D}^N$, $i \in I$, $L \in \mathcal{D}$가 없다는 뜻이다. 신고 $L$도 $\mathcal{D}$에서만 고른다. $\mathcal{D} = \operatorname{Pref}(A)$이면 [[social-choice-function|사회 선택 함수와 조작]]의 "조작할 수 없다"와 같은 말이다. 모든 $p \in \mathcal{D}^N$에서 $f(p) = \operatorname{pk}(p(i))$인 $i \in I$를 $f$의 $\mathcal{D}$에서의 독재자라 한다.

다음이 성립한다. (2)–(5)에서 $p \in \operatorname{Uni}(A)^N$이다.

1. (봉우리가 하나인 선호)
   - (i) $\succ \, \in \operatorname{Pref}(A)$의 봉우리가 하나인 것은 정확히, $a < b < c$, $a \succ b$, $c \succ b$인 $a, b, c \in A$가 없을 때이다.
   - (ii) $B$가 $A$의 공집합이 아닌 부분집합이고 $\succ \, \in \operatorname{Uni}(A)$이면 $\succ$를 $B$로 제한한 것은 $\operatorname{Uni}(B)$에 든다.
   - (iii) $|\operatorname{Uni}(A)| = 2^{|A| - 1}$이다.
2. ($\mu_k$의 성질) $k \in I$, $x \in A$라 하자.
   - (i) $x = \mu_k(p)$인 것은 정확히, 봉우리가 $x$ 이하인 투표자가 $k$명 이상이고 봉우리가 $x$ 이상인 투표자가 $N - k + 1$명 이상일 때이다.
   - (ii) $\mu_k(p) = \operatorname{pk}(p(i))$인 $i \in I$가 있다. $k + 1 \in I$이면 $\mu_k(p) \le \mu_{k+1}(p)$이다.
3. (중위 투표자 정리)
   - (i) $N = 2k - 1$이고 $\mu = \mu_k(p)$이면, $\mu$가 아닌 모든 $y \in A$에서 $(\mu, y) \in M_p$이다.
   - (ii) $N = 2k$이고 $x \in A$이면, 모든 $y \in A$에서 $|I_p(x, y)| \ge |I_p(y, x)|$인 것은 정확히 $\mu_k(p) \le x \le \mu_{k+1}(p)$일 때이다.
4. (다수결 관계)
   - (i) $N$이 홀수이든 짝수이든 $M_p$는 추이적이다.
   - (ii) $N = 2k - 1$이면 $M_p \in \operatorname{Uni}(A)$이고 $M_p$의 봉우리는 $\mu_k(p)$이다.
   - (iii) $N$이 짝수이고 $|A| \ge 2$이면 $M_p$가 선호가 아닌 $p \in \operatorname{Uni}(A)^N$이 있다.
5. (조작할 수 없는 규칙) $k \in I$라 하자.
   - (i) $p$에 $\mu_k(p)$를 대응시키는 함수 $\operatorname{Uni}(A)^N \to A$는 $\operatorname{Uni}(A)$에서 조작할 수 없고 전사이다.
   - (ii) $N \ge 2$이고 $|A| \ge 2$이면 이 함수에는 $\operatorname{Uni}(A)$에서의 독재자가 없다.
:::

:::english
Preferences, $\operatorname{Pref}(A)$, lists, profiles, best alternatives, the sets $I_p(x, y)$ and the majority relation $M_p$ are those of the entry on social welfare functions and Condorcet's example. Let $N$ be a natural number and $I = \{1, \dots, N\}$. The set $A$ of alternatives is a nonempty finite set of integers, and $<$, $\le$ denote the order of the integers. This order only records where the alternatives are placed, and has nothing to do with who likes what.

**Single-peaked preferences.** The best alternative of $\succ \, \in \operatorname{Pref}(A)$ in $A$ is called the **peak** of $\succ$ and is written $\operatorname{pk}(\succ)$. With $t = \operatorname{pk}(\succ)$, we say that $\succ$ is **single-peaked** exactly when $x \succ y$ for all $x, y \in A$ with $y < x \le t$ or $t \le x < y$. The set of all such preferences is written $\operatorname{Uni}(A)$.

**The $k$-th peak in order of size.** $\operatorname{Uni}(A)^N$ is the set of all profiles whose values are all in $\operatorname{Uni}(A)$. For $p \in \operatorname{Uni}(A)^N$ and $x \in A$ put $\Lambda_p(x) = \{i \in I : \operatorname{pk}(p(i)) \le x\}$. For $k \in I$ we write $\mu_k(p)$ for the least $x \in A$ with $|\Lambda_p(x)| \ge k$. There is such an $x$, because $|\Lambda_p(x)| = N \ge k$ for $x = \max A$. If $N = 2k - 1$, we call $\mu_k(p)$ the **median peak** of $p$.

**Manipulation on a restricted domain.** Let $\mathcal{D}$ be a nonempty subset of $\operatorname{Pref}(A)$ and $\mathcal{D}^N$ the set of all profiles whose values are all in $\mathcal{D}$. A function $f : \mathcal{D}^N \to A$ is **strategy-proof on $\mathcal{D}$** exactly when there are no $p \in \mathcal{D}^N$, $i \in I$, $L \in \mathcal{D}$ with
$$
f(L, p_{-i}) \succ_i^p f(p).
$$
The report $L$ is also chosen from $\mathcal{D}$ only. If $\mathcal{D} = \operatorname{Pref}(A)$, this means the same as "strategy-proof" in the entry on social choice functions and manipulation. An $i \in I$ with $f(p) = \operatorname{pk}(p(i))$ for all $p \in \mathcal{D}^N$ is called a dictator of $f$ on $\mathcal{D}$.

The following hold. In (2)–(5), $p \in \operatorname{Uni}(A)^N$.

1. (Single-peaked preferences)
   - (i) $\succ \, \in \operatorname{Pref}(A)$ is single-peaked exactly when there are no $a, b, c \in A$ with $a < b < c$, $a \succ b$ and $c \succ b$.
   - (ii) If $B$ is a nonempty subset of $A$ and $\succ \, \in \operatorname{Uni}(A)$, then the restriction of $\succ$ to $B$ is in $\operatorname{Uni}(B)$.
   - (iii) $|\operatorname{Uni}(A)| = 2^{|A| - 1}$.
2. (Properties of $\mu_k$) Let $k \in I$ and $x \in A$.
   - (i) $x = \mu_k(p)$ exactly when at least $k$ voters have a peak at most $x$ and at least $N - k + 1$ voters have a peak at least $x$.
   - (ii) There is $i \in I$ with $\mu_k(p) = \operatorname{pk}(p(i))$. If $k + 1 \in I$, then $\mu_k(p) \le \mu_{k+1}(p)$.
3. (The median voter theorem)
   - (i) If $N = 2k - 1$ and $\mu = \mu_k(p)$, then $(\mu, y) \in M_p$ for every $y \in A$ other than $\mu$.
   - (ii) If $N = 2k$ and $x \in A$, then $|I_p(x, y)| \ge |I_p(y, x)|$ for every $y \in A$ exactly when $\mu_k(p) \le x \le \mu_{k+1}(p)$.
4. (The majority relation)
   - (i) Whether $N$ is odd or even, $M_p$ is transitive.
   - (ii) If $N = 2k - 1$, then $M_p \in \operatorname{Uni}(A)$ and the peak of $M_p$ is $\mu_k(p)$.
   - (iii) If $N$ is even and $|A| \ge 2$, there is $p \in \operatorname{Uni}(A)^N$ for which $M_p$ is not a preference.
5. (Strategy-proof rules) Let $k \in I$.
   - (i) The function $\operatorname{Uni}(A)^N \to A$ sending $p$ to $\mu_k(p)$ is strategy-proof on $\operatorname{Uni}(A)$ and surjective.
   - (ii) If $N \ge 2$ and $|A| \ge 2$, this function has no dictator on $\operatorname{Uni}(A)$.
:::

## 직관

대안이 한 줄로 놓여 있다고 합시다. 온도나 시각처럼 크기가 있는 것을 하나 고르는 경우입니다. 봉우리가 하나인 선호는 가장 좋은 자리가 하나 있고, 거기서 왼쪽으로 가든 오른쪽으로 가든 멀어질수록 덜 좋아한다는 것입니다. 왼쪽에 있는 대안과 오른쪽에 있는 대안 가운데 어느 쪽을 더 좋아하는지는 정해지지 않습니다. 가운데 놓인 대안이 양옆의 둘보다 모두 못한 골짜기가 없다는 것과 같은 말입니다.

콩도르세의 예 $abc$, $bca$, $cab$에서는 대안을 어떻게 늘어놓아도 가운데 놓인 것을 맨 뒤로 둔 사람이 있습니다. 봉우리가 하나인 선호만 있으면 이런 일이 없어서 다수결이 돌고 돌지 않습니다. 이기는 것은 봉우리를 크기순으로 늘어놓았을 때 한가운데의 것입니다. 중위의 왼쪽에 있는 대안과 견주면, 봉우리가 중위 이상인 사람이 모두 중위를 더 좋아하고 그런 사람이 반을 넘기 때문입니다.

조작할 수 없다는 것도 자리를 세어 압니다. 봉우리가 중위의 왼쪽에 있는 사람은 신고를 바꾸어 중위를 오른쪽으로 옮길 수는 있어도 왼쪽으로 당겨 올 수는 없습니다. 오른쪽으로 가면 자기 봉우리에서 더 멀어집니다.

[[gibbard-satterthwaite-theorem|기버드–새터스웨이트 정리]]와 어긋나지 않는 것은 정의역이 다르기 때문입니다. 그 정리는 모든 선호를 신고할 수 있는 함수에 대한 것이고, 여기서는 참 선호도 신고도 봉우리가 하나인 것뿐입니다.

## 증명

:::idea
"$a \succ b$이고 $c \succ b$인 가운데 $b$가 없다"는 말로 바꾸면 세 대안만 보면 된다. 중위에 관한 것은 봉우리가 $x$ 이하인 투표자와 $x$ 이상인 투표자의 수를 세어 얻는다.
:::

:::hint
$x$, $y$, $z$ 가운데 정수의 순서로 가운데 놓인 것이 무엇인지에 따라, $(x, y), (y, z) \in M_p$에서 $(x, z) \in M_p$를 끌어내 보라.
:::

:::hint
투표자 $i$의 봉우리 $t$가 $x = \mu_k(p)$보다 작다고 하자. $y < x$일 때 $i$가 신고를 바꾼 뒤에 봉우리가 $y$ 이하인 투표자는 모두, 바꾸기 전에 봉우리가 $t$와 $y$ 가운데 큰 것 이하였다.
:::

:::proof
$A$의 공집합이 아닌 부분집합이 최솟값과 최댓값을 갖는 것은 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)이다. 투표자의 집합의 원소의 개수는 [[subset-of-finite-set|유한집합의 부분집합]]의 (1), (2)와 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1), (2)로 견준다. $p$에서 투표자 $i$의 봉우리를 $t_i$로 쓴다.

**(1)의 증명.** (i) $\succ$의 봉우리 $t$가 하나이고 $a < b < c$라 하자. $b \le t$이면 $a < b \le t$에서 $b \succ a$이고, $t \le b$이면 $t \le b < c$에서 $b \succ c$이다. 따라서 $a \succ b$와 $c \succ b$가 함께 성립하지 않는다. 거꾸로 그런 $a$, $b$, $c$가 없다고 하고 $t$를 가장 좋은 대안이라 하자. $y < x \le t$라 하자. $x = t$이면 $t \succ y$이다. $x < t$이면 $t \succ x$이고, $y \succ x$라면 $y < x < t$가 가정과 어긋나므로 $x \succ y$이다. $t \le x < y$일 때도 같다.

(ii) 제한한 것은 [[partial-order|부분순서와 전순서]]의 정의에 의해 $B$ 위의 선호이고, (i)의 조건은 $A$에서 성립하면 $B$에서도 성립한다.

(iii) $n = |A|$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $n = 1$이면 선호가 공집합 하나이고 봉우리가 하나이다. $n \ge 2$이고 원소가 $n - 1$개인 집합에서 성립한다고 하자. $\succ \, \in \operatorname{Uni}(A)$의 목록에서 마지막 대안을 $w$라 하면 다른 모든 대안이 $w$보다 앞선다. $w$가 $\min A$도 $\max A$도 아니면 $\min A < w < \max A$이고 양쪽이 모두 $w$보다 앞서서 (i)과 어긋난다. 따라서 $w$는 $\min A$이거나 $\max A$이고, $n \ge 2$이므로 둘은 다르다.

$e$가 $\min A$나 $\max A$일 때, 마지막 대안이 $e$인 $\succ \, \in \operatorname{Uni}(A)$에 $A - \{e\}$로의 제한을 대응시키자. 값은 (ii)에 의해 $\operatorname{Uni}(A - \{e\})$에 들고, $e$가 마지막이라는 것과 제한이 $\succ$를 정하므로 단사이다. 전사이기도 하다. $\operatorname{Uni}(A - \{e\})$의 원소의 목록 끝에 $e$를 붙인 선호를 생각하자. $a < b < c$이고 $a$, $c$가 $b$보다 앞서면, $e$는 $A$의 끝에 놓인 대안이므로 $b \ne e$이고, $e$는 $b$보다 앞서지 않으므로 $a, c \ne e$이다. 그러면 $a$, $b$, $c$가 처음 선호에 대해 (i)과 어긋난다. 따라서 귀납 가정에 의해 $|\operatorname{Uni}(A)| = 2^{n-2} + 2^{n-2} = 2^{n-1}$이다.

**(2)의 증명.** (i) $y < x$인 $y \in A$가 있으면 그 가운데 가장 큰 것을 $x^-$라 하자. 봉우리가 $x$ 이상이 아닌 투표자의 집합은 $x^-$가 있으면 $\Lambda_p(x^-)$이고 없으면 $\emptyset$이다. $y \le y'$이면 $\Lambda_p(y) \subseteq \Lambda_p(y')$이다. 따라서 $x$보다 작은 모든 $y \in A$에서 $|\Lambda_p(y)| < k$인 것은, 봉우리가 $x$ 이상이 아닌 투표자가 $k - 1$명 이하라는 말, 곧 봉우리가 $x$ 이상인 투표자가 $N - k + 1$명 이상이라는 말이다. $x = \mu_k(p)$는 여기에 $|\Lambda_p(x)| \ge k$를 더한 것이다.

(ii) $x = \mu_k(p)$라 하자. (i)의 두 집합의 원소의 개수의 합은 $N + 1$ 이상이므로 두 집합은 서로소가 아니다. 둘 다에 드는 $i$에서 $t_i = x$이다. $|\Lambda_p(\mu_{k+1}(p))| \ge k + 1 \ge k$이므로 $\mu_k(p) \le \mu_{k+1}(p)$이다.

**(3)의 증명.** 다음 두 가지를 쓴다. $y < x$이면, $t_i \ge x$인 투표자 $i$는 $y < x \le t_i$이므로 $x$를 $y$보다 좋아한다. $x < y$이면, $t_i \le x$인 투표자 $i$는 $x$를 $y$보다 좋아한다.

(i) $N - k + 1 = k$이므로 (2)의 (i)에 의해 봉우리가 $\mu$ 이하인 투표자도, $\mu$ 이상인 투표자도 $k$명 이상이다. 따라서 $y \ne \mu$이면 $|I_p(\mu, y)| \ge k$이고 $|I_p(y, \mu)| \le N - k = k - 1$이다.

(ii) $\mu_k(p) \le x \le \mu_{k+1}(p)$라 하자. 봉우리가 $x$ 이하인 투표자는 $k$명 이상이고, 봉우리가 $x$ 이상인 투표자는 봉우리가 $\mu_{k+1}(p)$ 이상인 투표자를 모두 품으므로 (2)의 (i)에 의해 $N - (k + 1) + 1 = k$명 이상이다. 따라서 $y \ne x$이면 $|I_p(x, y)| \ge k \ge |I_p(y, x)|$이다. $y = x$이면 두 수가 모두 $0$이다. 거꾸로 $x < \mu_k(p)$라 하고 $y = \mu_k(p)$로 두면, 봉우리가 $y$ 이상인 투표자가 $N - k + 1 = k + 1$명 이상이고 이들은 $y$를 $x$보다 좋아하므로 $|I_p(y, x)| > |I_p(x, y)|$이다. $\mu_{k+1}(p) < x$이면 $y = \mu_{k+1}(p)$로 두어, 봉우리가 $y$ 이하인 투표자가 $k + 1$명 이상이므로 같은 결론을 얻는다.

**(4)의 증명.** (i) $(x, y), (y, z) \in M_p$라 하자. $(a, a) \notin M_p$이고 $(a, b)$와 $(b, a)$가 함께 $M_p$에 들지 않으므로 $x$, $y$, $z$는 서로 다르다. $a \ne b$이면 $|I_p(a, b)| + |I_p(b, a)| = N$이므로, $(a, b) \in M_p$는 $2|I_p(a, b)| > N$이라는 말이다. 정수의 순서로 셋의 가운데 놓인 것을 본다.

- 가운데가 $y$일 때: (1)의 (i)에 의해, $x \succ_i^p y$이면 $z \succ_i^p y$가 아니므로 $y \succ_i^p z$이고 $x \succ_i^p z$이다. 곧 $I_p(x, y) \subseteq I_p(x, z)$이고 $(x, z) \in M_p$이다.
- 가운데가 $x$일 때: $z \succ_i^p x$이면 $y \succ_i^p x$가 아니므로 $x \succ_i^p y$이고 $z \succ_i^p y$이다. 곧 $I_p(z, x) \subseteq I_p(z, y)$이고 $2|I_p(z, x)| \le 2|I_p(z, y)| < N$이므로 $(x, z) \in M_p$이다.
- 가운데가 $z$일 때: $y \succ_i^p z$이면 $x \succ_i^p z$가 아니므로 $z \succ_i^p x$이고 $y \succ_i^p x$이다. 곧 $I_p(y, z) \subseteq I_p(y, x)$인데 $2|I_p(y, z)| > N > 2|I_p(y, x)|$이므로 이 경우는 없다.

(ii) $N$이 홀수이므로 사회 선호 함수 항목의 (4)의 (i)에 의해 서로 다른 두 대안마다 정확히 한쪽이 $M_p$에 든다. (i)과 함께 $M_p$는 선호이다. $a < b < c$이고 $(a, b), (c, b) \in M_p$라 하면, $I_p(a, b)$와 $I_p(c, b)$는 원소의 개수의 두 배가 모두 $N$보다 크므로 서로소가 아니다. 둘 다에 드는 $i$에서 $a \succ_i^p b$, $c \succ_i^p b$가 되어 (1)의 (i)과 어긋난다. 따라서 (1)의 (i)에 의해 $M_p \in \operatorname{Uni}(A)$이다. (3)의 (i)에 의해 $M_p$의 가장 좋은 대안은 $\mu_k(p)$이다.

(iii) $a = \min A$, $c = \max A$로 두면 $a \ne c$이다. $A$를 작은 것부터 적은 목록과 큰 것부터 적은 목록은 봉우리가 하나인 선호이다. $N / 2$명에게 앞의 것을, 나머지 $N / 2$명에게 뒤의 것을 주면 $|I_p(a, c)| = |I_p(c, a)|$이므로 $(a, c)$도 $(c, a)$도 $M_p$에 들지 않는다.

**(5)의 증명.** (i) $x = \mu_k(p)$, $L \in \operatorname{Uni}(A)$, $q = (L, p_{-i})$, $x' = \mu_k(q)$라 하고 $t = t_i$로 쓰자. $x' = x$이거나 $x \succ_i^p x'$임을 보이면 된다.

- $t = x$이면 $x$는 $p(i)$의 가장 좋은 대안이다.
- $t < x$라 하자. $y < x$인 $y \in A$에 대하여 $z = \max\{t, y\}$로 두면 $z < x$이다. $j \in \Lambda_q(y)$이면 $j = i$이거나 $t_j \le y$이므로 $j \in \Lambda_p(z)$이다. 따라서 $|\Lambda_q(y)| \le |\Lambda_p(z)| < k$이고, $x' \ne y$이다. 그러므로 $x \le x'$이다. $x < x'$이면 $t \le x < x'$이므로 $x \succ_i^p x'$이다.
- $x < t$라 하자. $j \in \Lambda_p(x)$이면 $j \ne i$이므로 $j \in \Lambda_q(x)$이다. 따라서 $|\Lambda_q(x)| \ge k$이고 $x' \le x$이다. $x' < x$이면 $x' < x \le t$이므로 $x \succ_i^p x'$이다.

전사인 것: $x \in A$이면 봉우리가 $x$인 $\operatorname{Uni}(A)$의 원소가 있다. $x$ 이하인 대안을 큰 것부터 적고 그 뒤에 $x$보다 큰 대안을 작은 것부터 적은 목록이 그것이다. 모두에게 이것을 주면 $\mu_k(p) = x$이다.

(ii) $i \in I$라 하자. $a = \min A$, $c = \max A$로 두면 $a \ne c$이다. $k \ge 2$이면 $i$에게 봉우리가 $a$인 것을, 나머지에게 봉우리가 $c$인 것을 준다. $y < c$이면 $|\Lambda_p(y)| = 1 < k$이므로 $\mu_k(p) = c \ne a$이다. $k = 1$이면 $i$에게 봉우리가 $c$인 것을, 나머지에게 봉우리가 $a$인 것을 준다. $|\Lambda_p(a)| = N - 1 \ge 1$이므로 $\mu_1(p) = a \ne c$이다. 어느 경우에나 $i$는 독재자가 아니다.
:::

## 예시와 반례

:::example[대안이 넷이고 투표자가 세 명일 때]
$A = \{1, 2, 3, 4\}$의 봉우리가 하나인 선호는 $1234$, $2134$, $2314$, $2341$, $3214$, $3241$, $3421$, $4321$의 여덟 개입니다. 세 사람의 선호가 $1234$, $3421$, $4321$이면 봉우리는 $1$, $3$, $4$이고 중위 봉우리는 $3$입니다. $3$은 $1$과 $2$를 두 표 대 한 표로 이기고, $4$도 두 표 대 한 표로 이깁니다. 나머지도 견주면 $M_p$는 목록 $3421$입니다.
:::

:::example[다수결 관계가 아무의 선호도 아닐 때]
$A = \{1, 2, 3, 4\}$이고 세 사람의 선호가 $2341$, $3214$, $4321$이라 합시다. 봉우리가 $2$, $3$, $4$이므로 중위 봉우리는 $3$입니다. $3$은 다른 셋을 이기고, $2$는 $4$를 두 표 대 한 표로, $4$는 $1$을 두 표 대 한 표로, $2$는 $1$을 세 표로 이깁니다. 그래서 $M_p$는 목록 $3241$입니다. 봉우리가 하나인 선호이지만 세 사람 가운데 누구의 선호도 아닙니다.
:::

:::counterexample[모든 선호를 신고할 수 있을 때의 중위]
$A = \{1, 2, 3\}$, $N = 3$이고, 모든 프로필에 가장 좋은 대안 셋의 중위를 대응시킵니다. 첫째 사람의 참 선호가 목록 $132$이고 다른 두 사람의 가장 좋은 대안이 $2$, $3$이면 값은 $2$입니다. 첫째 사람이 가장 좋은 대안을 $3$으로 신고하면 값은 $3$이 되고, 첫째 사람은 $3$을 $2$보다 좋아합니다. 목록 $132$는 $1 < 2 < 3$에서 가운데 $2$가 맨 뒤이므로 봉우리가 하나인 선호가 아닙니다.
:::

:::counterexample[투표자가 두 명일 때의 동점]
$A = \{1, 2, 3\}$이고 두 사람의 선호가 $123$, $321$이면 $M_p = \emptyset$입니다. $\mu_1(p) = 1$이고 $\mu_2(p) = 3$이므로 (3)의 (ii)에 의해 세 대안 모두 다수결로 지지 않습니다. 다른 모든 대안을 이기는 대안은 없습니다.
:::

## 확인 질문

:::check[대안을 큰 것부터 거꾸로 늘어놓으면 봉우리가 하나인 선호는 달라집니까?]
달라지지 않습니다. (1)의 (i)의 조건은 $a$와 $c$를 바꾸어도 같은 말이므로, $x$를 $-x$로 바꾸어 순서를 뒤집어도 같은 선호가 봉우리가 하나입니다. $N = 2k - 1$일 때의 중위 봉우리도 같은 대안입니다. (2)의 (i)에서 $N - k + 1 = k$이기 때문입니다.
:::

:::check[$N$이 홀수일 때 중위 봉우리 대신 봉우리의 평균에 가장 가까운 대안을 뽑으면 조작할 수 있습니까?]
조작할 수 있는 경우가 있습니다. $A = \{0, 1, 2, 3\}$, $N = 3$이고 봉우리가 $1$, $0$, $0$이면 평균은 $1/3$이고 가장 가까운 대안은 $0$입니다. 첫째 사람이 봉우리가 $3$인 선호를 신고하면 평균이 $1$이 되어 $1$이 뽑힙니다. 첫째 사람에게는 $1$이 가장 좋은 대안입니다.
:::
