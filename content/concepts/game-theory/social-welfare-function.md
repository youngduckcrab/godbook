---
title: 사회 선호 함수와 콩도르세의 예
title_en: Social Welfare Functions and Condorcet's Example
aliases: [사회 선호 함수, 사회 후생 함수, 선호 프로필, 콩도르세의 역설, 무관한 대안으로부터의 독립, 만장일치 조건, 보르다 점수, social welfare function, Condorcet paradox, independence of irrelevant alternatives, unanimity, Borda count]
kind: definition
field: game-theory
msc: ["91B14", "91B12"]
level: undergrad
summary: 유한한 대안의 집합 위의 엄격한 전순서를 선호라 하고, 여러 투표자의 선호를 하나의 선호로 바꾸는 함수를 사회 선호 함수라 한다. 만장일치 조건과 독립 조건, 독재자를 정의하고, 짝마다의 다수결이 추이적이지 않을 수 있다는 콩도르세의 예와 보르다 점수가 독립 조건을 만족하지 않는 예를 증명한다.
requires: [partial-order, well-ordered-set, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, image-of-finite-set, injective-surjective-bijective, order-of-symmetric-group, factorial, sum-over-a-finite-set, well-ordering-principle, strategic-form-game]
sources:
  - ref: bonifacio-arrow-theorem
    loc: "2 Preliminaries, p.2–3"
    checked: original
    note: "출처는 유한집합 위의 'strict linear order' 를 선호로, 선호의 유한 열을 프로필로 두고, 프로필마다 선호 하나를 주는 함수를 '(social welfare) rule' 이라 한다. 'unanimous', 'independent (of irrelevant alternatives)', 'dictatorial' 의 정의가 p.3 에 있고 이 항목의 만장일치 조건, 독립 조건, 독재자와 같다. 출처는 처음부터 사람이 둘 이상이고 대안이 셋 이상이라고 둔다. 이 항목은 사람이 하나이거나 대안이 둘 이하인 경우도 허락한다. 선호를 목록으로 적는 것도 p.2 에 있다."
  - ref: afp-games-and-social-choice
    loc: "thys/ArrowImpossibilityGS/Thys/Arrow_Order.thy:36, 119–139; thys/ArrowImpossibilityGS/Thys/GS.thy:17–26"
    checked: original
    note: "Arrow_Order.thy 의 Lin, Prof, SWF, unanimity, IIA, dictator 가 이 항목의 선호, 프로필, 사회 선호 함수, 만장일치 조건, 독립 조건, 독재자에 대응한다. 출처는 순서쌍 (a, b)가 선호 L 에 든다는 것을 a < b 로 적어 뒤에 오는 쪽이 더 좋은 대안이다. 이 항목은 앞에 오는 쪽을 더 좋은 대안으로 적는다. (2)의 위로 옮긴 선호가 GS.thy 의 Top 이고, (2)의 (i)이 그 다음 보조정리 Top_in_Lin 이다."
  - ref: livson-prokopenko-condorcet-arrow
    loc: "2.1 Arrow’s Impossibility Theorem, p.2–3, Definition 2.1.1, p.3; 2.2 Condorcet’s Paradox, Table 1, p.3"
    checked: original
    note: "(4)의 (iii)의 세 사람의 프로필이 출처의 Table 1 과 같다. 출처는 동순위를 허락하는 순서를 쓰고, 추이성을 함수의 조건으로 따로 두어 다수결도 'social welfare function' 이라 부른다. 이 항목에서는 값이 늘 엄격한 전순서인 함수만 사회 선호 함수라 하므로, 대안이 셋 이상일 때의 다수결은 사회 선호 함수가 아닐 수 있다."
  - ref: knight-game-theory-class-site
    loc: "Social Choice, src/solutions/social-choice.md:63–74, 111–165, 178–232; src/topics/social-choice.md:61–105"
    checked: original
    note: "'Borda’s method' 는 대안마다 자기보다 뒤에 놓인 대안의 수를 점수로 주어 더하는 것이고 (5)의 점수와 같다. 출처는 점수가 가장 큰 대안을 뽑는 데 쓰고, 점수로 대안을 줄 세우면 돌고 도는 일이 생기지 않는다고도 적는다(144–165). 출처의 'Simple majority rule' 이 (4)의 다수결 관계이다. 출처의 Question 3 은 다섯 사람의 다른 프로필로 다수결이 돌고 도는 것을 보인다. Question 4 에서는 열두 사람 가운데 한 사람이 대안 C 의 자리만 옮겨 A 와 B 의 동점이 깨지고, (5)의 (iii)과 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유한집합과 원소의 개수 $|A|$는 [[finite-set]], [[number-of-elements-is-unique]]의 것이고, 엄격한 전순서는 [[partial-order|부분순서와 전순서]]의 것이다. $A$는 유한집합이고 $N$은 자연수이며 $I = \{1, \dots, N\}$이다. $A$의 원소를 **대안**(alternative), $I$의 원소를 **투표자**(voter)라 한다. $A$는 공집합이어도 된다.

**선호와 프로필.** $A$ 위의 엄격한 전순서를 $A$ 위의 **선호**(preference)라 하고, 그 전체의 집합을 $\operatorname{Pref}(A)$로 쓴다. 선호 $\succ$에 대하여 $a \succ b$를 "$\succ$에서 $a$가 $b$보다 앞선다"고 읽고, $a \succeq b$는 "$a \succ b$이거나 $a = b$"를 뜻한다. 앞서는 쪽이 더 좋은 대안이다.

$I$에서 $\operatorname{Pref}(A)$로의 함수 $p$를 **선호 프로필**이라 하고, 선호 프로필 전체의 집합을 $\operatorname{Pref}(A)^N$으로 쓴다. $(a, b) \in p(i)$를 $a \succ_i^p b$로 쓰고 "투표자 $i$가 $p$에서 $a$를 $b$보다 좋아한다"고 읽는다. $a, b \in A$에 대하여
$$
I_p(a, b) = \{i \in I : a \succ_i^p b\}
$$
로 둔다. $a \ne b$이면 $I_p(b, a) = I - I_p(a, b)$이다. $L \in \operatorname{Pref}(A)$이고 $i \in I$일 때, 투표자 $i$의 선호만 $L$로 바꾼 프로필은 [[strategic-form-game|전략형 게임]]의 기호로 $(L, p_{-i})$이다.

**사회 선호 함수.** 함수 $\Phi : \operatorname{Pref}(A)^N \to \operatorname{Pref}(A)$를 **사회 선호 함수**(social welfare function)라 한다. $(a, b) \in \Phi(p)$를 $a \succ_\Phi^p b$로 쓴다.

- $\Phi$가 **만장일치 조건**(unanimity)을 만족하는 것은 정확히, $a \ne b$인 모든 $a, b \in A$와 $I_p(a, b) = I$인 모든 프로필 $p$에서 $a \succ_\Phi^p b$일 때이다.
- $\Phi$가 **독립 조건**(independence of irrelevant alternatives)을 만족하는 것은 정확히, $I_p(a, b) = I_q(a, b)$인 모든 $a, b \in A$와 프로필 $p$, $q$에서 "$a \succ_\Phi^p b$"와 "$a \succ_\Phi^q b$"가 함께 성립하거나 함께 성립하지 않을 때이다. 이것은 투표자의 선호에서 사회의 선호를 정하는 함수에 대한 조건이고, 협상 규칙에 대한 같은 이름의 조건 "무관한 대안으로부터의 독립"과는 다른 조건이다.
- $i \in I$가 $\Phi$의 **독재자**(dictator)인 것은 정확히 모든 프로필 $p$에서 $\Phi(p) = p(i)$일 때이다.

다음이 성립한다. $m = |A|$로 쓴다.

1. (목록)
   - (i) $h : \{1, \dots, m\} \to A$가 [[injective-surjective-bijective|전단사]]이면, "$h(j)$가 $h(k)$보다 앞서는 것은 정확히 $j < k$일 때"라고 정한 관계는 $A$ 위의 선호이다. $h$에 이 선호를 대응시키는 함수는 $\{1, \dots, m\}$에서 $A$로의 전단사 전체의 집합에서 $\operatorname{Pref}(A)$로의 전단사이다. 이 선호를 목록 $h(1)\,h(2) \cdots h(m)$으로 적는다.
   - (ii) $\operatorname{Pref}(A)$는 공집합이 아닌 유한집합이다. $m \le 1$이면 원소가 하나이고, $m \ge 1$이면 원소를 $m!$개([[factorial|계승]]) 갖는다.
   - (iii) $\succ$가 $A$ 위의 선호이고 $S$가 $A$의 공집합이 아닌 부분집합이면, 모든 $b \in S$에서 $a \succeq b$인 $a \in S$가 정확히 하나 있다. 이 $a$를 $S$에서 $\succ$의 **가장 좋은 대안**이라 한다.
2. (위로 옮긴 선호) $\succ \, \in \operatorname{Pref}(A)$이고 $S \subseteq A$라 하자. 다음 둘 가운데 하나가 성립하는 순서쌍 $(a, b) \in A \times A$ 전체의 집합을 $\operatorname{Top}_S(\succ)$로 쓴다. (가) $a \in S$이고 $b \notin S$이다. (나) $a$, $b$가 둘 다 $S$에 들거나 둘 다 $S$에 들지 않고, $a \succ b$이다.
   - (i) $\operatorname{Top}_S(\succ)$는 $A$ 위의 선호이다.
   - (ii) $S \ne \emptyset$이면 $A$에서 $\operatorname{Top}_S(\succ)$의 가장 좋은 대안은 $S$에서 $\succ$의 가장 좋은 대안이다.
   - (iii) $T \subseteq S$이고 $a \in T$, $b \in A$라 하자. $\operatorname{Top}_S(\succ)$에서 $a$가 $b$보다 앞서면 $\operatorname{Top}_T(\succ)$에서도 $a$가 $b$보다 앞선다. 특히 $a \succ b$이면 $\operatorname{Top}_T(\succ)$에서 $a$가 $b$보다 앞선다.
   - (iv) $a$가 $A$에서 $\succ$의 가장 좋은 대안이면 $\operatorname{Top}_{\{a\}}(\succ)$는 $\succ$와 같다.
3. (독재자)
   - (i) $i \in I$이면 $\Phi(p) = p(i)$로 정한 함수는 사회 선호 함수이고, 만장일치 조건과 독립 조건을 만족하며, $i$가 그 독재자이다.
   - (ii) $m \ge 2$이면 사회 선호 함수의 독재자는 많아야 하나이다. $m \le 1$이면 사회 선호 함수는 하나뿐이고 모든 투표자가 그 독재자이다.
4. (짝마다의 다수결) 프로필 $p$에 대하여
   $$
   \begin{aligned}
   M_p = \{&(a, b) \in A \times A : \\
   &|I_p(a, b)| > |I_p(b, a)|\}
   \end{aligned}
   $$
   를 $p$의 **다수결 관계**라 한다.
   - (i) $a \ne b$이면 $(a, b)$와 $(b, a)$ 가운데 많아야 하나가 $M_p$에 들고, $N$이 홀수이면 정확히 하나가 든다. $(a, a)$는 $M_p$에 들지 않는다. $N$이 짝수이고 $m \ge 2$이면, 서로 다른 어떤 $a$, $b$에 대하여 $(a, b)$와 $(b, a)$가 모두 $M_p$에 들지 않는 프로필 $p$가 있다.
   - (ii) $m \le 2$이고 $N$이 홀수이면, $p$에 $M_p$를 대응시키는 함수는 사회 선호 함수이고 만장일치 조건과 독립 조건을 만족한다. $m = 2$이고 $N \ge 3$이 홀수이면 이 함수에는 독재자가 없다.
   - (iii) (콩도르세) $A = \{a, b, c\}$가 원소를 $3$개 갖고 $N = 3$이며 $p(1)$, $p(2)$, $p(3)$이 차례로 목록 $abc$, $bca$, $cab$이면 $M_p = \{(a, b), (b, c), (c, a)\}$이다. 이 관계는 추이적이지 않으므로 선호가 아니다.
   - (iv) $m \ge 3$이고 $N \ge 3$이 홀수이면 $M_p$가 추이적이지 않은 프로필 $p$가 있다.
5. (보르다 점수) 프로필 $p$와 $a \in A$에 대하여, 투표자마다 $a$보다 뒤에 놓은 대안의 수를 세어 더한
   $$
   \beta_p(a) = \sum_{i \in I} |\{b \in A : a \succ_i^p b\}|
   $$
   를 $a$의 **보르다 점수**(Borda score)라 한다. $\rhd$가 $A$ 위의 선호일 때, $\beta_p(a) > \beta_p(b)$이거나, $\beta_p(a) = \beta_p(b)$이고 $a \rhd b$인 순서쌍 $(a, b)$ 전체의 집합을 $\Phi_\rhd(p)$로 쓴다.
   - (i) $\Phi_\rhd$는 사회 선호 함수이고 만장일치 조건을 만족한다.
   - (ii) $m \ge 3$이고 $N \ge 2$이면 $\Phi_\rhd$에는 독재자가 없다.
   - (iii) $A = \{a, b, c\}$가 원소를 $3$개 갖고 $N = 5$이면, 어떤 $\rhd$에 대해서도 $\Phi_\rhd$는 독립 조건을 만족하지 않는다.
:::

:::english
Finite sets and the number of elements $|A|$ are those of their entries, and strict total orders are those of the entry on partial orders and total orders. Let $A$ be a finite set, $N$ a natural number, and $I = \{1, \dots, N\}$. The elements of $A$ are called **alternatives** and the elements of $I$ are called **voters**. The set $A$ may be empty.

**Preferences and profiles.** A strict total order on $A$ is called a **preference** on $A$, and the set of all of them is written $\operatorname{Pref}(A)$. For a preference $\succ$ we read $a \succ b$ as "$a$ is ahead of $b$ in $\succ$", and $a \succeq b$ means "$a \succ b$ or $a = b$". The one that is ahead is the better alternative.

A function $p$ from $I$ to $\operatorname{Pref}(A)$ is called a **preference profile**, and the set of all preference profiles is written $\operatorname{Pref}(A)^N$. We write $(a, b) \in p(i)$ as $a \succ_i^p b$ and read it as "voter $i$ prefers $a$ to $b$ in $p$". For $a, b \in A$ put
$$
I_p(a, b) = \{i \in I : a \succ_i^p b\}.
$$
If $a \ne b$, then $I_p(b, a) = I - I_p(a, b)$. For $L \in \operatorname{Pref}(A)$ and $i \in I$, the profile in which only the preference of voter $i$ is changed to $L$ is $(L, p_{-i})$ in the notation of the entry on strategic form games.

**Social welfare functions.** A function $\Phi : \operatorname{Pref}(A)^N \to \operatorname{Pref}(A)$ is called a **social welfare function**. We write $(a, b) \in \Phi(p)$ as $a \succ_\Phi^p b$.

- $\Phi$ satisfies the **unanimity condition** exactly when $a \succ_\Phi^p b$ for all $a, b \in A$ with $a \ne b$ and all profiles $p$ with $I_p(a, b) = I$.
- $\Phi$ satisfies the **independence condition** (independence of irrelevant alternatives) exactly when, for all $a, b \in A$ and profiles $p$, $q$ with $I_p(a, b) = I_q(a, b)$, the statements "$a \succ_\Phi^p b$" and "$a \succ_\Phi^q b$" either both hold or both fail. This is a condition on functions that determine a social preference from the preferences of voters, and it is different from the condition of the same name on bargaining rules.
- $i \in I$ is a **dictator** of $\Phi$ exactly when $\Phi(p) = p(i)$ for every profile $p$.

The following hold. We write $m = |A|$.

1. (Lists)
   - (i) If $h : \{1, \dots, m\} \to A$ is a bijection, then the relation defined by "$h(j)$ is ahead of $h(k)$ exactly when $j < k$" is a preference on $A$. The function sending $h$ to this preference is a bijection from the set of all bijections from $\{1, \dots, m\}$ to $A$ onto $\operatorname{Pref}(A)$. We write this preference as the list $h(1)\,h(2) \cdots h(m)$.
   - (ii) $\operatorname{Pref}(A)$ is a nonempty finite set. It has one element if $m \le 1$, and it has $m!$ elements if $m \ge 1$.
   - (iii) If $\succ$ is a preference on $A$ and $S$ is a nonempty subset of $A$, there is exactly one $a \in S$ with $a \succeq b$ for every $b \in S$. This $a$ is called the **best alternative** of $\succ$ in $S$.
2. (Preferences with a set moved to the top) Let $\succ \, \in \operatorname{Pref}(A)$ and $S \subseteq A$. We write $\operatorname{Top}_S(\succ)$ for the set of all pairs $(a, b) \in A \times A$ for which one of the following holds: (a) $a \in S$ and $b \notin S$; (b) $a$ and $b$ are both in $S$ or both not in $S$, and $a \succ b$.
   - (i) $\operatorname{Top}_S(\succ)$ is a preference on $A$.
   - (ii) If $S \ne \emptyset$, the best alternative of $\operatorname{Top}_S(\succ)$ in $A$ is the best alternative of $\succ$ in $S$.
   - (iii) Let $T \subseteq S$, $a \in T$ and $b \in A$. If $a$ is ahead of $b$ in $\operatorname{Top}_S(\succ)$, then $a$ is ahead of $b$ in $\operatorname{Top}_T(\succ)$ as well. In particular, if $a \succ b$, then $a$ is ahead of $b$ in $\operatorname{Top}_T(\succ)$.
   - (iv) If $a$ is the best alternative of $\succ$ in $A$, then $\operatorname{Top}_{\{a\}}(\succ)$ equals $\succ$.
3. (Dictators)
   - (i) If $i \in I$, the function defined by $\Phi(p) = p(i)$ is a social welfare function, it satisfies the unanimity condition and the independence condition, and $i$ is a dictator of it.
   - (ii) If $m \ge 2$, a social welfare function has at most one dictator. If $m \le 1$, there is only one social welfare function and every voter is a dictator of it.
4. (Pairwise majority) For a profile $p$, the set
   $$
   \begin{aligned}
   M_p = \{&(a, b) \in A \times A : \\
   &|I_p(a, b)| > |I_p(b, a)|\}
   \end{aligned}
   $$
   is called the **majority relation** of $p$.
   - (i) If $a \ne b$, at most one of $(a, b)$ and $(b, a)$ is in $M_p$, and exactly one of them is if $N$ is odd. The pair $(a, a)$ is not in $M_p$. If $N$ is even and $m \ge 2$, there is a profile $p$ such that, for some distinct $a$ and $b$, neither $(a, b)$ nor $(b, a)$ is in $M_p$.
   - (ii) If $m \le 2$ and $N$ is odd, the function sending $p$ to $M_p$ is a social welfare function that satisfies the unanimity condition and the independence condition. If $m = 2$ and $N \ge 3$ is odd, this function has no dictator.
   - (iii) (Condorcet) If $A = \{a, b, c\}$ has $3$ elements, $N = 3$, and $p(1)$, $p(2)$, $p(3)$ are the lists $abc$, $bca$, $cab$ in this order, then $M_p = \{(a, b), (b, c), (c, a)\}$. This relation is not transitive, so it is not a preference.
   - (iv) If $m \ge 3$ and $N \ge 3$ is odd, there is a profile $p$ for which $M_p$ is not transitive.
5. (Borda scores) For a profile $p$ and $a \in A$, count for each voter the alternatives placed behind $a$ and add:
   $$
   \beta_p(a) = \sum_{i \in I} |\{b \in A : a \succ_i^p b\}|.
   $$
   This is called the **Borda score** of $a$. For a preference $\rhd$ on $A$, we write $\Phi_\rhd(p)$ for the set of all pairs $(a, b)$ such that $\beta_p(a) > \beta_p(b)$, or $\beta_p(a) = \beta_p(b)$ and $a \rhd b$.
   - (i) $\Phi_\rhd$ is a social welfare function and satisfies the unanimity condition.
   - (ii) If $m \ge 3$ and $N \ge 2$, then $\Phi_\rhd$ has no dictator.
   - (iii) If $A = \{a, b, c\}$ has $3$ elements and $N = 5$, then $\Phi_\rhd$ does not satisfy the independence condition for any $\rhd$.
:::

## 직관

투표자마다 대안을 좋은 것부터 한 줄로 적어 냅니다. 이 줄들을 받아 다시 한 줄을 돌려주는 규칙이 사회 선호 함수입니다. 동점이 없는 줄만 받고 동점이 없는 줄만 돌려줍니다. "투표자", "사회", "독재자"는 이 함수를 말하기 위한 이름이고, 정의에 적힌 것 말고 다른 뜻은 없습니다.

두 조건은 모두 대안 두 개를 놓고 묻습니다. 만장일치 조건은 모든 사람이 $a$를 $b$보다 앞에 적었으면 돌려주는 줄에서도 그래야 한다는 것입니다. 독립 조건은 돌려주는 줄에서 $a$와 $b$ 가운데 누가 앞서는지가, 사람마다 $a$와 $b$ 가운데 누구를 앞에 적었는지만으로 정해진다는 것입니다. 셋째 대안을 어디에 적었는지는 $a$와 $b$의 순서에 영향을 주지 않습니다. 이 조건은 확률의 독립이나 벡터의 일차독립과는 상관이 없습니다. 만장일치 조건도 협조 게임에서 말하는 만장일치 게임과는 다른 것입니다.

대안이 둘뿐이고 사람이 홀수이면 다수결이 두 조건을 만족합니다. 대안이 셋이면 짝마다 다수결을 해서 한 줄을 만들 수 있을 것 같지만, 세 사람이 $abc$, $bca$, $cab$로 적으면 다수결은 $a$를 $b$ 앞에, $b$를 $c$ 앞에, $c$를 $a$ 앞에 둡니다. 저마다의 줄은 추이적인데 다수결로 얻은 관계는 돌고 돕니다. 이것이 콩도르세의 예입니다.

점수를 더하면 돌고 도는 일은 없습니다. 수의 크기 비교는 추이적이기 때문입니다. 대신 독립 조건이 깨집니다. $a$와 $b$의 순서를 그대로 둔 채 $c$를 옮기기만 해도 $a$와 $b$의 점수 차가 바뀔 수 있습니다.

## 증명

**(1)의 증명.** (i) 정수의 $<$는 비반사적이고 추이적이며 $j \ne k$이면 $j < k$이거나 $k < j$이다. $h$가 전단사이므로 정한 관계는 $A$ 위의 엄격한 전순서이다. 이 선호에서 $h(j)$보다 앞서는 대안은 $h(1), \dots, h(j - 1)$의 $j - 1$개이다. 따라서 $g$와 $h$가 같은 선호를 주고 $g(k) = h(j)$이면 $k - 1 = j - 1$이고, $g = h$이다. 곧 이 대응은 단사이다.

전사인 것: $\succ$를 $A$ 위의 선호라 하고 $a \in A$마다 $U_a = \{x \in A : x \succ a\}$, $r(a) = |U_a| + 1$로 둔다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). $a \notin U_a$이므로 $U_a \ne A$이고, 같은 항목의 (2)에 의해 $1 \le r(a) \le m$이다. $a \succ b$이면 추이성에 의해 $U_a \subseteq U_b$이고 $a \in U_b$, $a \notin U_a$이므로 $r(a) < r(b)$이다. 따라서 $r : A \to \{1, \dots, m\}$은 단사이다. [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $r$의 상은 원소를 $m$개 갖고, 유한집합의 부분집합의 (2)에 의해 $\{1, \dots, m\}$과 같다. 곧 $r$은 전단사이다. $h = r^{-1}$로 두면, $a \succ b$이면 $r(a) < r(b)$이고, $b \succ a$이면 $r(b) < r(a)$이므로, $h(j) \succ h(k)$인 것은 정확히 $j < k$일 때이다.

(ii) $A$가 원소를 $m$개 가지므로 $\{1, \dots, m\}$에서 $A$로의 전단사 $h_0$이 있다. $m = 0$이면 이런 함수는 공집합 하나뿐이고, (i)에 의해 $\operatorname{Pref}(A)$의 원소는 하나이다. $m \ge 1$이면 $h$에 $h \circ h_0^{-1}$을 대응시키는 것은 전단사 $h : \{1, \dots, m\} \to A$ 전체에서 $A$의 치환 전체로의 전단사이고, 되돌리는 대응은 $\sigma$에 $\sigma \circ h_0$을 대응시키는 것이다. [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)에 의해 그 개수는 $m!$이다. $m = 1$이면 $1! = 1$이다.

(iii) 부분순서와 전순서 항목의 (2)에 의해 "$x \succ y$이거나 $x = y$"는 $A$ 위의 전순서이다. $x \succeq y$를 "$x$가 $y$ 이하이다"로 읽은 이 전순서에서, $S$는 공집합이 아닌 유한 부분집합이므로 [[well-ordered-set|정렬집합]]의 (7)의 (iii)에 의해 최소 원소를 갖는다. 그 원소가 찾는 $a$이다. $a$와 $a'$이 모두 조건을 만족하면 $a \succeq a'$이고 $a' \succeq a$이므로 반대칭성에 의해 $a = a'$이다.

**(2)의 증명.** (i) $x \in S$이면 $\kappa(x) = 1$, $x \notin S$이면 $\kappa(x) = 2$로 두자. $(x, y) \in \operatorname{Top}_S(\succ)$인 것은 정확히 $\kappa(x) < \kappa(y)$이거나, $\kappa(x) = \kappa(y)$이고 $x \succ y$일 때이다. $x \succ x$가 아니므로 비반사적이다. $(x, y)$와 $(y, z)$가 들면 $\kappa(x) \le \kappa(y) \le \kappa(z)$이다. 어느 한 곳에서 $<$이면 $\kappa(x) < \kappa(z)$이고, 두 곳 모두 등호이면 $x \succ y$, $y \succ z$에서 $x \succ z$이다. 따라서 추이적이다. $x \ne y$이면 $\kappa(x) \ne \kappa(y)$이거나, $\kappa(x) = \kappa(y)$이고 $x \succ y$ 또는 $y \succ x$이므로 $(x, y)$나 $(y, x)$가 든다.

(ii) $a$를 $S$에서 $\succ$의 가장 좋은 대안이라 하자. $b \in S$이고 $b \ne a$이면 $a \succ b$이므로 (나)에 의해, $b \notin S$이면 (가)에 의해 $\operatorname{Top}_S(\succ)$에서 $a$가 $b$보다 앞선다.

(iii) $b \notin T$이면 $a \in T$이므로 (가)에 의해 $\operatorname{Top}_T(\succ)$에서 $a$가 앞선다. $b \in T$이면 $a, b \in T \subseteq S$이므로 가정은 $a \succ b$라는 말이고, (나)에 의해 $\operatorname{Top}_T(\succ)$에서 $a$가 앞선다. $S = A$이면 $\operatorname{Top}_A(\succ)$는 $\succ$와 같으므로 둘째 문장이 나온다.

(iv) $x \succ y$라 하자. $y = a$이면 $a \succeq x$이므로 $x \succ a$일 수 없다. 따라서 $y \ne a$이다. $x = a$이면 (가)에 의해, $x \ne a$이면 (나)에 의해 $(x, y) \in \operatorname{Top}_{\{a\}}(\succ)$이다. 두 엄격한 전순서 가운데 하나가 다른 하나에 포함되면 둘은 같다. 실제로 $(x, y)$가 큰 쪽에만 들면 $x \ne y$이므로 $(y, x)$가 작은 쪽에 들고, 그러면 큰 쪽에 $(x, y)$와 $(y, x)$가 모두 들어 부분순서와 전순서 항목의 (2)와 어긋난다.

**(3)의 증명.** (i) 값이 $p(i) \in \operatorname{Pref}(A)$이므로 사회 선호 함수이고, 정의에 의해 $i$가 독재자이다. $I_p(a, b) = I$이면 $i \in I_p(a, b)$이므로 $a \succ_\Phi^p b$이다. $a \succ_\Phi^p b$는 $i \in I_p(a, b)$라는 말이므로 $I_p(a, b)$만으로 정해진다.

(ii) $m \ge 2$이고 $i \ne j$가 모두 독재자라 하자. (1)의 (i)로 선호 $L$을 하나 잡고, $L$의 거꾸로 된 관계를 $L'$이라 하면 부분순서와 전순서 항목의 (5)에 의해 $L'$도 선호이다. $m \ge 2$이므로 $L \ne L'$이다. $p(j) = L'$이고 나머지 투표자 $k$에서 $p(k) = L$인 프로필에서 $L = p(i) = \Phi(p) = p(j) = L'$이 되어 모순이다. $m \le 1$이면 (1)의 (ii)에 의해 $\operatorname{Pref}(A)$의 원소가 하나이므로, 사회 선호 함수는 하나뿐이고 모든 $i$와 $p$에서 $\Phi(p) = p(i)$이다.

**(4)의 증명.** (i) 두 수에 대하여 $|I_p(a, b)| > |I_p(b, a)|$와 $|I_p(b, a)| > |I_p(a, b)|$는 함께 성립하지 않고, $I_p(a, a) = \emptyset$이므로 $(a, a) \notin M_p$이다. $a \ne b$이면 $I$는 서로소인 $I_p(a, b)$와 $I_p(b, a)$의 합집합이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 두 수의 합은 $N$이다. $N$이 홀수이면 두 수는 같지 않으므로 정확히 하나가 성립한다. $N = 2k$이고 $m \ge 2$이면, 선호 $L$을 하나 잡고 투표자 $1, \dots, k$는 $L$을, 나머지 $k$명은 $L$의 거꾸로 된 관계를 갖게 한다. 서로 다른 모든 $a$, $b$에서 두 수가 $k$로 같다.

(ii) (i)에 의해 $M_p$는 비반사적이고, 서로 다른 두 대안마다 정확히 한쪽이 든다. $m \le 2$이면 추이적이다. 실제로 $(x, y), (y, z) \in M_p$이면 $x \ne y$, $y \ne z$이고 $m \le 2$이므로 $z = x$인데, 그러면 $(x, y)$와 $(y, x)$가 모두 들어 (i)과 어긋난다. 곧 그런 $x$, $y$, $z$가 없다. 따라서 $M_p$는 선호이다. $I_p(a, b) = I$이면 $N > 0$이므로 $(a, b) \in M_p$이다. $a \ne b$일 때 $|I_p(b, a)| = N - |I_p(a, b)|$이므로 $(a, b) \in M_p$인지는 $I_p(a, b)$만으로 정해지고, $a = b$이면 늘 들지 않는다. 이제 $A = \{a, b\}$가 원소를 $2$개 갖고 $N \ge 3$이라 하자. $i \in I$에 대하여 $p(i)$가 목록 $ab$이고 나머지 투표자의 선호가 $ba$이면 $|I_p(b, a)| = N - 1 > 1 = |I_p(a, b)|$이므로 $M_p \ne p(i)$이다. 따라서 $i$는 독재자가 아니다.

(iii) $I_p(a, b) = \{1, 3\}$, $I_p(b, c) = \{1, 2\}$, $I_p(c, a) = \{2, 3\}$이다. 세 집합의 원소는 모두 $2$개이고 여집합의 원소는 $1$개이므로 (i)에 의해 $M_p$는 적힌 집합이다. $(a, b), (b, c) \in M_p$인데 $(a, c) \notin M_p$이다.

(iv) $N = 2k + 1$($k \ge 1$)로 쓰고, 서로 다른 대안 $a$, $b$, $c$를 잡고 나머지 대안을 한 줄로 늘어놓아 $w$라 하자. $p(1)$, $p(2)$, $p(3)$을 목록 $abcw$, $bcaw$, $cabw$로 둔다. $i \ge 4$인 투표자는 $N - 3 = 2(k - 1)$명이다. 그 가운데 짝수인 $i$에게는 목록 $abcw$를, 홀수인 $i$에게는 그 거꾸로 된 관계를 준다. $i$와 $i + 1$을 짝지으면 두 무리는 $k - 1$명씩이다. 그래서 서로 다른 두 대안 $x$, $y$마다 $i \ge 4$인 투표자는 $|I_p(x, y)|$와 $|I_p(y, x)|$에 똑같이 $k - 1$을 더한다. (iii)에서 센 것에 의해 $(a, b), (b, c), (c, a) \in M_p$이고, (i)에 의해 $(a, c) \notin M_p$이다.

**(5)의 증명.** 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

(i) 비반사적인 것과 서로 다른 두 대안 가운데 하나가 앞서는 것은 정의에서 바로 나온다. $(x, y)$와 $(y, z)$가 $\Phi_\rhd(p)$에 들면 $\beta_p(x) \ge \beta_p(y) \ge \beta_p(z)$이다. 어느 한 곳에서 $>$이면 $\beta_p(x) > \beta_p(z)$이고, 모두 등호이면 $x \rhd y$, $y \rhd z$에서 $x \rhd z$이다. 따라서 추이적이다. 만장일치 조건을 보자. $a \ne b$이고 $I_p(a, b) = I$라 하자. 투표자 $i$마다 추이성에 의해 $\{x \in A : b \succ_i^p x\} \subseteq \{x \in A : a \succ_i^p x\}$이고, $b$는 오른쪽에만 든다. 따라서 유한집합의 부분집합의 (2)에 의해 오른쪽의 원소가 적어도 하나 더 많다. $i$에 대해 더하면 $\beta_p(a) \ge \beta_p(b) + N > \beta_p(b)$이다.

(ii) $i \in I$라 하자. 서로 다른 대안 $a$, $b$를 잡고, $p(i)$를 $a$가 첫째, $b$가 둘째인 목록으로, 나머지 투표자의 선호를 모두 $b$가 첫째이고 $a$가 마지막인 목록으로 둔다. 그러면
$$
\begin{aligned}
\beta_p(a) &= m - 1, \\
\beta_p(b) &= (m - 2) + (N - 1)(m - 1)
\end{aligned}
$$
이다. $N \ge 2$이고 $m \ge 3$이므로 $\beta_p(b) \ge 2m - 3 > m - 1 = \beta_p(a)$이다. 따라서 $\Phi_\rhd(p)$에서는 $b$가 $a$보다 앞서고 $p(i)$에서는 $a$가 앞선다. $i$는 독재자가 아니다.

(iii) 투표자 $1$, $2$, $3$의 선호는 두 프로필 $p$, $q$에서 모두 $abc$이고, 투표자 $4$, $5$의 선호는 $p$에서 $bca$, $q$에서 $bac$라 하자. $I_p(a, b) = I_q(a, b) = \{1, 2, 3\}$이다. 그런데 $\beta_p(a) = 3 \cdot 2 = 6$, $\beta_p(b) = 3 \cdot 1 + 2 \cdot 2 = 7$이고, $\beta_q(a) = 3 \cdot 2 + 2 \cdot 1 = 8$, $\beta_q(b) = 7$이다. $\rhd$와 상관없이 $p$에서는 $b$가 $a$보다 앞서고 $q$에서는 $a$가 $b$보다 앞선다.

## 예시와 반례

:::example[위로 옮긴 선호]
$A = \{a, b, c, d\}$이고 $\succ$가 목록 $abcd$이면, $\operatorname{Top}_{\{b, d\}}(\succ)$는 목록 $bdac$입니다. $b$와 $d$를 위로 올리되 둘 사이의 순서와 $a$, $c$ 사이의 순서는 그대로 둔 것입니다. $\operatorname{Top}_{\emptyset}(\succ)$와 $\operatorname{Top}_{A}(\succ)$는 모두 $\succ$ 자신입니다.
:::

:::example[두 조건을 만족하지만 다수결도 독재도 아닌 사회 선호 함수]
$A = \{a, b\}$가 원소를 $2$개 갖는다고 합시다. $I_p(b, a) = I$이면 $\Phi(p)$를 $ba$로, 아니면 $ab$로 정합니다. 만장일치 조건은 정의에서 바로 나옵니다. $\Phi(p)$가 $I_p(a, b)$만으로 정해지므로 독립 조건도 만족합니다. $N \ge 2$이면, 투표자 $i$만 $ba$를 갖는 프로필에서 $\Phi(p)$는 $ab$이므로 독재자가 없습니다. $N$이 짝수여도 정해지는 함수입니다.
:::

:::counterexample[만장일치 조건을 만족하지 않는 상수함수]
$m \ge 2$이고 $L$이 선호일 때, 모든 $p$에서 $\Phi(p) = L$로 둡니다. $a \succ_\Phi^p b$인지가 $p$와 상관없으므로 독립 조건은 만족합니다. 모든 투표자가 $L$의 거꾸로 된 관계를 가질 때 만장일치 조건이 깨집니다. 그 프로필에서 $\Phi(p)$는 누구의 선호와도 다르므로 독재자도 없습니다.
:::

:::counterexample[투표자가 네 명일 때의 다수결 관계]
$A = \{a, b\}$이고 네 사람의 선호가 $ab$, $ab$, $ba$, $ba$이면 $M_p = \emptyset$입니다. $a \ne b$인데 어느 쪽도 앞서지 않으므로 $M_p$는 선호가 아닙니다. (4)의 (ii)에서 $N$이 홀수라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[콩도르세의 예의 프로필에서 세 대안의 보르다 점수는 얼마입니까?]
모두 $3$입니다. 세 대안이 첫째, 둘째, 셋째 자리에 한 번씩 놓이므로 저마다 $2 + 1 + 0 = 3$입니다. 그래서 $\Phi_\rhd(p)$는 $\rhd$ 자신입니다.
:::

:::check[$N = 1$이면 다수결 관계는 무엇입니까?]
$M_p = p(1)$입니다. $a \succ_1^p b$이면 $|I_p(a, b)| = 1 > 0 = |I_p(b, a)|$이고, 아니면 $I_p(a, b) = \emptyset$이기 때문입니다. 대안이 몇 개이든 추이적이고, 투표자 $1$이 독재자입니다. (4)의 (iv)에 $N \ge 3$이라는 가정이 필요한 까닭입니다.
:::
