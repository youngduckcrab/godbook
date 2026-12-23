---
title: 기버드–새터스웨이트 정리
title_en: The Gibbard–Satterthwaite Theorem
aliases: [기버드-새터스웨이트 정리, 조작 불가능성과 독재자, Gibbard-Satterthwaite theorem, strategy-proofness and dictatorship]
kind: theorem
field: game-theory
msc: ["91B14", "91B12"]
level: undergrad
summary: 대안이 셋 이상일 때 조작할 수 없고 모든 대안을 값으로 갖는 사회 선택 함수에는 독재자가 정확히 하나 있다는 기버드–새터스웨이트 정리를 애로 정리에서 끌어낸다. 두 대안을 모두가 위로 올렸을 때 뽑히는 쪽을 앞에 두면 사회 선호 함수가 된다는 것이 증명의 중심이다. 전사라는 조건과 대안의 수를 뺄 수 없다는 예도 보인다.
requires: [social-welfare-function, arrow-impossibility-theorem, social-choice-function, number-of-elements-is-unique, injective-surjective-bijective]
proof: full
sources:
  - ref: afp-games-and-social-choice
    loc: "thys/ArrowImpossibilityGS/Thys/GS.thy:10–11, 58, 140–178, 180–201, 203–219, 221–230, 233–242"
    checked: original
    note: "이 항목의 증명은 출처의 길을 따른다. 출처는 니산의 글을 따라 애로 정리의 따름정리로 증명한다고 줄 10–11 에 적는다. swf 가 이 항목의 Φ_f 이고, SWF_swf 가 (1)의 (i), una_swf 와 IIA_swf 가 (ii), dict_swf 가 (iii)의 독재자에 관한 문장, Gibbard_Satterthwaite 가 (2)이다. 예시 '모두의 첫째 대안이 같을 때' 처럼 모두의 첫째 대안을 위로 옮긴 프로필에 una_Top 을 쓰는 것은 una_swf 의 증명(180–201)과 같은 방법이다. 출처는 f 가 전사라고 처음부터 가정하고 대안의 집합이 무한이어도 된다. 출처에서는 순서쌍의 뒤에 오는 쪽이 더 좋은 대안이라 (a, b)와 (b, a)가 바뀌어 있다."
  - ref: ninjbat-gibbard-satterthwaite
    loc: "1 Introduction, 2 The preliminaries, Theorem 2.1, 3 The proof, PDF 쪽 p.1–4"
    checked: original
    note: "Theorem 2.1 은 전사 대신, 모두의 첫째 대안이 같으면 그것을 뽑는다는 조건으로 진술한다. 예시 '모두의 첫째 대안이 같을 때' 가 조작할 수 없고 전사인 함수는 그 조건을 만족한다는 것이다. 출처의 증명은 애로 정리를 쓰지 않고 결정 집합을 직접 줄인다."
  - ref: knight-game-theory-class-site
    loc: "Social Choice, src/solutions/social-choice.md:221–232"
    checked: original
    note: "정리의 진술이 증명 없이 있고, 보르다 점수로 뽑는 규칙이 조작되는 것과 이어 말한다. (4)가 그 관계이다."
  - ref: elkind-preference-restrictions
    loc: "3.1 Condorcet Winners, p.10–11"
    checked: original
    note: "전사인 투표 규칙이 모든 프로필 위에서 조작할 수 없으면 독재라는 말로 정리를 증명 없이 적고(p.11), 정의역을 좁히면 독재가 아니어도 조작할 수 없는 규칙이 있다고 잇는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
선호, 프로필, $a \succ_i^p b$, 사회 선호 함수와 그 독재자, 만장일치 조건, 독립 조건은 [[social-welfare-function|사회 선호 함수와 콩도르세의 예]]의 것이고, 사회 선택 함수, 조작할 수 없다는 말, 사회 선택 함수의 독재자, 위로 옮긴 프로필 $\operatorname{Top}_S(p)$는 [[social-choice-function|사회 선택 함수와 조작]]의 것이다. $A$는 공집합이 아닌 유한한 대안의 집합, $N$은 자연수, $I = \{1, \dots, N\}$이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

사회 선택 함수 $f : \operatorname{Pref}(A)^N \to A$와 프로필 $p$에 대하여
$$
\begin{aligned}
\Phi_f(p) = \{&(a, b) \in A \times A : a \ne b, \\
&f(\operatorname{Top}_{\{a, b\}}(p)) = a\}
\end{aligned}
$$
로 둔다.

다음이 성립한다.

1. ($f$가 정하는 사회 선호 함수) $f$가 조작할 수 없고 [[injective-surjective-bijective|전사]]이면 다음이 성립한다.
   - (i) $\Phi_f$는 사회 선호 함수이다.
   - (ii) $\Phi_f$는 만장일치 조건과 독립 조건을 만족한다.
   - (iii) 모든 프로필 $p$에서 $f(p)$는 $A$에서 $\Phi_f(p)$의 가장 좋은 대안이다. 따라서 $\Phi_f$의 독재자는 $f$의 독재자이다.
2. (기버드–새터스웨이트 정리) $|A| \ge 3$이고 $f$가 조작할 수 없고 전사이면, $f$의 독재자가 정확히 하나 있다.
3. (독재자와 두 조건) $|A| \ge 3$이면, 사회 선택 함수가 조작할 수 없고 전사인 것은 정확히 독재자가 있을 때이다.
4. (보르다 점수) $|A| \ge 3$이고 $N \ge 2$이면, $A$ 위의 어떤 선호 $\rhd$에 대해서도 보르다 점수로 뽑는 사회 선택 함수 $f_\rhd$를 조작할 수 있다.
5. (가정이 필요하다) 다음 사회 선택 함수는 조작할 수 없고 독재자가 없다.
   - (i) (전사를 뺄 때) $|A| \ge 2$일 때의 상수함수. 또 $|A| \ge 3$이고 $N$이 홀수이며 $a, b \in A$가 서로 다를 때, $a$와 $b$ 사이의 다수결로 정한 함수, 곧 $|I_p(a, b)| > |I_p(b, a)|$이면 $a$, 아니면 $b$를 값으로 하는 함수.
   - (ii) ($|A| \ge 3$을 뺄 때) $A = \{a, b\}$가 원소를 $2$개 갖고 $N \ge 3$이 홀수일 때 $a$와 $b$ 사이의 다수결로 정한 함수. 이 함수는 전사이다.
:::

:::english
Preferences, profiles, $a \succ_i^p b$, social welfare functions and their dictators, the unanimity condition and the independence condition are those of the entry on social welfare functions and Condorcet's example. Social choice functions, being strategy-proof, dictators of social choice functions, and the profiles $\operatorname{Top}_S(p)$ with a set moved to the top are those of the entry on social choice functions and manipulation. Let $A$ be a nonempty finite set of alternatives, $N$ a natural number, and $I = \{1, \dots, N\}$. The number of elements $|A|$ is that of its entry.

For a social choice function $f : \operatorname{Pref}(A)^N \to A$ and a profile $p$ put
$$
\begin{aligned}
\Phi_f(p) = \{&(a, b) \in A \times A : a \ne b, \\
&f(\operatorname{Top}_{\{a, b\}}(p)) = a\}.
\end{aligned}
$$

The following hold.

1. (The social welfare function determined by $f$) If $f$ is strategy-proof and surjective, the following hold.
   - (i) $\Phi_f$ is a social welfare function.
   - (ii) $\Phi_f$ satisfies the unanimity condition and the independence condition.
   - (iii) For every profile $p$, $f(p)$ is the best alternative of $\Phi_f(p)$ in $A$. Hence a dictator of $\Phi_f$ is a dictator of $f$.
2. (The Gibbard–Satterthwaite theorem) If $|A| \ge 3$ and $f$ is strategy-proof and surjective, then $f$ has exactly one dictator.
3. (Dictators and the two conditions) If $|A| \ge 3$, a social choice function is strategy-proof and surjective exactly when it has a dictator.
4. (Borda scores) If $|A| \ge 3$ and $N \ge 2$, then for every preference $\rhd$ on $A$ the social choice function $f_\rhd$ that chooses by Borda scores is manipulable.
5. (The assumptions are needed) The following social choice functions are strategy-proof and have no dictator.
   - (i) (Without surjectivity) A constant function for $|A| \ge 2$. Also, for $|A| \ge 3$, odd $N$ and distinct $a, b \in A$, the function defined by majority between $a$ and $b$, that is, the function whose value is $a$ if $|I_p(a, b)| > |I_p(b, a)|$ and $b$ otherwise.
   - (ii) (Without $|A| \ge 3$) For $A = \{a, b\}$ with $2$ elements and odd $N \ge 3$, the function defined by majority between $a$ and $b$. This function is surjective.
:::

## 직관

사회 선택 함수는 대안 하나만 뽑으므로 $a$와 $b$ 가운데 어느 쪽이 앞서는지를 바로 말해 주지 않습니다. 그래서 물어봅니다. 모든 사람이 $a$와 $b$를 맨 위의 두 자리로 올리고, 둘 사이의 순서는 저마다 원래대로 두게 합니다. 조작할 수 없고 전사인 함수라면 이때 $a$나 $b$가 뽑힙니다. 뽑힌 쪽을 앞에 둡니다.

이렇게 두 개씩 물어 얻은 답이 돌고 돌지 않는다는 것이 증명의 첫 고비입니다. 세 대안 $a$, $b$, $c$를 함께 위로 올리면 셋 가운데 하나가 뽑힙니다. 단조성에 의해 그 대안은 둘씩 물었을 때에도 나머지 둘을 이깁니다. 돌고 도는 답에는 나머지 둘을 모두 이기는 대안이 없으므로 그런 일은 일어나지 않습니다.

그러고 나면 만장일치 조건과 독립 조건은 위로 옮긴 프로필의 성질과 단조성에서 나오고, 애로 정리가 독재자를 줍니다. 사회 선택 함수로 돌아오는 것도 단조성입니다. 대안이 셋 이상일 때 이 정리는, 전사이고 독재자가 없는 함수에는 조작할 수 있는 프로필이 적어도 하나 있다는 말입니다. 그런 프로필이 얼마나 많은지, 투표자가 그것을 알아볼 수 있는지는 말하지 않습니다.

## 증명

:::idea
두 대안을 모두가 위로 올렸을 때 뽑히는 쪽을 앞에 두어 사회 선호 함수를 만든다. 조작할 수 없는 함수의 단조성이 추이성과 독립 조건을 준다. 애로 정리로 얻은 독재자가 처음 함수의 독재자이다.
:::

:::hint
$f(\operatorname{Top}_{\{a, b, c\}}(p)) = x$일 때, $x$가 아닌 $y \in \{a, b, c\}$에 대하여 $f(\operatorname{Top}_{\{x, y\}}(p))$는 무엇인가?
:::

:::hint
모두가 $a$를 $b$보다 좋아하면 $\operatorname{Top}_{\{a, b\}}(p)$에서 $a$는 모두의 첫째 대안이다. 이 프로필에서 $\{a\}$를 다시 위로 옮기면 무엇이 달라지는가?
:::

:::proof
사회 선택 함수와 조작 항목의 (3)을 단조성이라 부르고, 사회 선호 함수 항목의 (2)를 위로 옮긴 선호의 성질이라 부른다. (1)의 증명에서 $f$는 조작할 수 없고 전사이다. $S$가 $A$의 공집합이 아닌 부분집합이면, $f$가 전사이므로 $f(q) \in S$인 프로필 $q$가 있고, 사회 선택 함수와 조작 항목의 (4)에 의해 모든 $p$에서 $f(\operatorname{Top}_S(p)) \in S$이다.

먼저 다음을 보인다.

(가) $S \subseteq A$이고 $x = f(\operatorname{Top}_S(p))$, $T \subseteq S$, $x \in T$이면 $f(\operatorname{Top}_T(p)) = x$이다.

투표자 $i$와 대안 $b$에 대하여 $\operatorname{Top}_S(p(i))$에서 $x$가 $b$보다 앞서면, 위로 옮긴 선호의 성질 (iii)에 의해 $\operatorname{Top}_T(p(i))$에서도 $x$가 $b$보다 앞선다. 단조성에 의해 $f(\operatorname{Top}_T(p)) = x$이다. $\operatorname{Top}_A(p) = p$이므로 $S = A$로 두면, $f(p) \in T$일 때 $f(\operatorname{Top}_T(p)) = f(p)$이다.

**(1)의 (i).** 프로필 $p$를 하나 잡는다. $\Phi_f(p)$는 정의에 의해 비반사적이다. $a \ne b$이면 $f(\operatorname{Top}_{\{a, b\}}(p)) \in \{a, b\}$이고, $(a, b)$와 $(b, a)$가 드는지는 모두 이 값으로 정해지므로 둘 가운데 정확히 하나가 $\Phi_f(p)$에 든다.

추이성을 보인다. $(a, b), (b, c) \in \Phi_f(p)$라 하자. $a \ne b$, $b \ne c$이고, $(a, b)$와 $(b, a)$가 함께 들지 않으므로 $c \ne a$이다. $S = \{a, b, c\}$, $x = f(\operatorname{Top}_S(p)) \in S$라 하자. $y \in S$이고 $y \ne x$이면 (가)를 $T = \{x, y\}$에 써서 $f(\operatorname{Top}_{\{x, y\}}(p)) = x$, 곧 $(x, y) \in \Phi_f(p)$를 얻는다. $x = b$이면 $(b, a) \in \Phi_f(p)$이고, $x = c$이면 $(c, b) \in \Phi_f(p)$인데, 둘 다 가정과 어긋난다. 따라서 $x = a$이고, $y = c$로 두면 $(a, c) \in \Phi_f(p)$이다. 이로써 $\Phi_f(p)$는 $A$ 위의 엄격한 전순서이다.

**(1)의 (ii).** *만장일치 조건.* $a \ne b$이고 모든 $i$에서 $a \succ_i^p b$라 하자. $r = \operatorname{Top}_{\{a, b\}}(p)$로 두면, 위로 옮긴 선호의 성질 (ii)에 의해 모든 $i$에서 $r(i)$의 가장 좋은 대안은 $a$이다. 같은 성질의 (iv)에 의해 $\operatorname{Top}_{\{a\}}(r) = r$이다. 따라서 $f(r) = f(\operatorname{Top}_{\{a\}}(r)) \in \{a\}$이고, $(a, b) \in \Phi_f(p)$이다.

*독립 조건.* $a, b \in A$이고 $I_p(a, b) = I_q(a, b)$라 하자. $a = b$이면 $(a, a)$는 어느 쪽에도 들지 않는다. $a \ne b$라 하고 $x = f(\operatorname{Top}_{\{a, b\}}(p))$라 하자. $x \in \{a, b\}$이다. $\{a, b\}$의 다른 원소를 $y$라 하자. 투표자 $i$와 대안 $z$에 대하여 $\operatorname{Top}_{\{a, b\}}(p(i))$에서 $x$가 $z$보다 앞선다고 하자. $z \notin \{a, b\}$이면 $x \in \{a, b\}$이므로 $\operatorname{Top}_{\{a, b\}}(q(i))$에서도 $x$가 앞선다. $z = y$이면 $x \succ_i^p y$이다. $I_p(a, b) = I_q(a, b)$이면 여집합인 $I_p(b, a)$와 $I_q(b, a)$도 같으므로 $x \succ_i^q y$이고, $\operatorname{Top}_{\{a, b\}}(q(i))$에서 $x$가 $y$보다 앞선다. 단조성에 의해 $f(\operatorname{Top}_{\{a, b\}}(q)) = x$이다. 따라서 $(a, b) \in \Phi_f(p)$인 것은 정확히 $x = a$일 때, 곧 정확히 $(a, b) \in \Phi_f(q)$일 때이다.

**(1)의 (iii).** $a = f(p)$라 하고 $b \in A$, $b \ne a$라 하자. (가)를 $S = A$, $T = \{a, b\}$에 쓰면 $f(\operatorname{Top}_{\{a, b\}}(p)) = a$이므로 $(a, b) \in \Phi_f(p)$이다. $b$가 임의이므로 $a$는 $\Phi_f(p)$의 가장 좋은 대안이다. $i$가 $\Phi_f$의 독재자이면 $\Phi_f(p) = p(i)$이므로 모든 $p$에서 $f(p)$는 $p(i)$의 가장 좋은 대안이고, $i$는 $f$의 독재자이다.

**(2)의 증명.** (1)의 (i), (ii)에 의해 $\Phi_f$는 만장일치 조건과 독립 조건을 만족하는 사회 선호 함수이다. $|A| \ge 3$이므로 [[arrow-impossibility-theorem|애로 정리]]의 (4)에 의해 $\Phi_f$의 독재자가 있고, (1)의 (iii)에 의해 그것은 $f$의 독재자이다. 하나뿐이라는 것은 사회 선택 함수와 조작 항목의 (5)의 (i)이다.

**(3)의 증명.** 한 방향은 (2)이고, 다른 방향은 사회 선택 함수와 조작 항목의 (5)의 (i)이다.

**(4)의 증명.** 사회 선택 함수와 조작 항목의 (6)의 (ii)에 의해 $f_\rhd$는 전사이고 독재자가 없다. 조작할 수 없다면 (2)에 의해 독재자가 있어야 하므로 모순이다.

**(5)의 증명.** 상수함수는 사회 선택 함수와 조작 항목의 (5)의 (i)에 의해 조작할 수 없고, $|A| \ge 2$이면 전사가 아니므로 같은 (i)에 의해 독재자가 없다. 다수결로 정한 함수는 같은 항목의 (5)의 (ii)에 의해 조작할 수 없다. $|A| \ge 3$이면 값이 $a$와 $b$뿐이어서 전사가 아니므로 $N = 1$일 때에도 독재자가 없다. $|A| = 2$이고 $N \ge 3$이면 같은 (ii)에 의해 독재자가 없고, 모두의 선호가 목록 $ab$이면 값이 $a$, 모두 $ba$이면 $b$이므로 전사이다.
:::

## 예시와 반례

:::example[모두의 첫째 대안이 같을 때]
$f$가 조작할 수 없고 전사이면, 모든 투표자의 가장 좋은 대안이 $a$인 프로필 $p$에서 $f(p) = a$입니다. $\operatorname{Top}_{\{a\}}(p) = p$이고 $f(\operatorname{Top}_{\{a\}}(p)) \in \{a\}$이기 때문입니다. 여기에는 $|A| \ge 3$이 쓰이지 않았습니다. 대안이 둘이고 $N$이 홀수일 때의 다수결도 이 성질을 갖습니다.
:::

:::example[대안이 셋이고 투표자가 두 명일 때]
$|A| = 3$, $N = 2$이면 프로필은 $6 \cdot 6 = 36$개이고 사회 선택 함수는 $3^{36}$개입니다. 프로그램으로 세면 그 가운데 조작할 수 없는 것은 $17$개이고, 전사인 것은 $2$개입니다. 정리에 의해 그 둘은 투표자 $1$이 독재자인 것과 투표자 $2$가 독재자인 것입니다. 나머지 $15$개는 값이 하나이거나 둘입니다.
:::

:::counterexample[두 대안 사이에서만 한 투표자를 따르는 함수]
$A = \{a, b, c\}$이고, $a \succ_1^p b$이면 $f(p) = a$, 아니면 $f(p) = b$라 합시다. 투표자 $1$은 이미 $a$와 $b$ 가운데 자기에게 더 좋은 것을 얻고 다른 투표자는 값을 바꾸지 못하므로 조작할 수 없습니다. 그러나 $p(1) = cab$이면 $f(p) = a$이고 $p(1)$의 가장 좋은 대안은 $c$이므로 투표자 $1$은 독재자가 아닙니다. $c$가 값이 아니어서 전사가 아닙니다.
:::

## 확인 질문

:::check[$|A| = 2$이고 $f$가 조작할 수 없고 전사이면 $\Phi_f(p)$는 무엇입니까?]
$A = \{a, b\}$이면 $\operatorname{Top}_{\{a, b\}}(p) = p$이므로, $f(p) = a$일 때 목록 $ab$이고 $f(p) = b$일 때 목록 $ba$입니다. (1)은 이 경우에도 성립하지만, 애로 정리를 쓸 수 없으므로 독재자가 있다는 결론은 나오지 않습니다.
:::

:::check[증명에서 $f$가 전사라는 것은 어디에 쓰입니까?]
$f(\operatorname{Top}_S(p)) \in S$를 모든 $S \ne \emptyset$에서 쓸 때입니다. 이것이 있어야 $\Phi_f(p)$에서 서로 다른 두 대안 가운데 하나가 앞서고, 만장일치 조건이 나옵니다. 값이 늘 $a$인 함수에서는 $b$, $c$가 $a$가 아닐 때 $f(\operatorname{Top}_{\{b, c\}}(p)) = a$이므로 $(b, c)$도 $(c, b)$도 $\Phi_f(p)$에 들지 않습니다.
:::
