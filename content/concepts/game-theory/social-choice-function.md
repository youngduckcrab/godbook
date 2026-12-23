---
title: 사회 선택 함수와 조작
title_en: Social Choice Functions and Manipulation
aliases: [사회 선택 함수, 조작할 수 있다, 조작할 수 없다, 정직한 신고, 보르다 규칙의 조작, social choice function, manipulable, strategy-proof, dictatorial social choice function, monotonicity]
kind: definition
field: game-theory
msc: ["91B14", "91B12"]
level: undergrad
summary: 투표자들의 선호에서 대안 하나를 뽑는 함수를 사회 선택 함수라 하고, 한 투표자가 자기 선호와 다른 선호를 적어 더 좋은 결과를 얻는 프로필이 있으면 조작할 수 있다고 한다. 조작할 수 없다는 것이 참 선호를 적는 것이 우월 전략이라는 말과 같다는 것, 조작할 수 없는 함수의 단조성, 대안 둘의 다수결은 조작할 수 없고 보르다 점수로 뽑는 규칙은 조작할 수 있다는 것을 증명한다.
requires: [social-welfare-function, strategic-form-game, dominated-strategy, finite-set, number-of-elements-is-unique, subset-of-finite-set, injective-surjective-bijective, mathematical-induction, partial-order]
sources:
  - ref: ninjbat-gibbard-satterthwaite
    loc: "2 The preliminaries, PDF 쪽 p.1; 3 The proof, Lemma 3.1 (Tops only), PDF 쪽 p.2–3"
    checked: original
    note: "'social choice function', 'manipulable', 'strategy proof', 'dictatorial' 의 정의가 있다. 출처는 대안이 셋 이상이라고 둔다. 'dictatorial' 은 한 사람으로 된 결정 집합이 있다는 말로 적혀 있고, 풀어 쓰면 이 항목의 독재자와 같은 조건이다. 출처의 만장일치 조건은 모두의 첫째 대안이 같으면 그것을 뽑는다는 것이고, 이 항목에는 쓰지 않는다. Lemma 3.1 은 모두의 첫째 대안이 a 나 b 이면 값도 a 나 b 라는 것이고, 원소가 둘 이하인 S 에서 (4)와 닮았으나 둘째 이하의 대안은 묻지 않는다."
  - ref: afp-games-and-social-choice
    loc: "thys/ArrowImpossibilityGS/Thys/GS.thy:13–20, 31–33, 66–69, 71–102, 104–138"
    checked: original
    note: "manipulable, dict, Top 이 이 항목의 조작할 수 있다는 말, 독재자, 위로 옮긴 선호에 대응한다. (2)가 not_manipulable(31–33)과 nonmanip(66–69), (3)이 보조정리 mono 이고 (4)가 una_Top 이며, 한 사람씩 바꾸어 가는 증명도 같다. 출처는 함수가 전사라고 두고 una_Top 을 보이고, 이 항목은 S 의 원소 하나가 값이라는 것만 가정한다. 출처에서는 순서쌍의 뒤에 오는 쪽이 더 좋은 대안이다."
  - ref: knight-game-theory-class-site
    loc: "Social Choice, src/topics/social-choice.md:82–105; src/solutions/social-choice.md:162–219"
    checked: original
    note: "조작의 정의와, 열두 사람과 세 대안의 프로필에서 보르다 점수를 조작하는 문제가 있다. 출처는 동점을 가르지 않고, 공동 첫째보다 단독 첫째를 좋아한다고 보아 이득을 말한다. (6)의 (i)은 동점을 정한 선호로 가르는 규칙이고, 네 대안의 프로필에서 동점 없이 같은 현상을 보인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
선호, 목록, 프로필, $p(i)$, $a \succ_i^p b$, $I_p(a, b)$, 가장 좋은 대안, 위로 옮긴 선호 $\operatorname{Top}_S(\succ)$, 다수결 관계, 보르다 점수는 [[social-welfare-function|사회 선호 함수와 콩도르세의 예]]의 것이다. $A$는 공집합이 아닌 유한한 대안의 집합, $N$은 자연수, $I = \{1, \dots, N\}$이다. 투표자 $i$의 선호만 $L$로 바꾼 프로필을 $(L, p_{-i})$로 쓴다.

함수 $f : \operatorname{Pref}(A)^N \to A$를 **사회 선택 함수**(social choice function)라 한다.

- 프로필 $p$, 투표자 $i \in I$, 선호 $L \in \operatorname{Pref}(A)$ 가운데
  $$
  f(L, p_{-i}) \succ_i^p f(p)
  $$
  인 것이 있을 때 $f$를 **조작할 수 있다**(manipulable)고 하고, 투표자 $i$가 $p$에서 $L$로 $f$를 조작한다고 한다. 그런 $p$, $i$, $L$이 없을 때 $f$를 **조작할 수 없다**(strategy-proof)고 한다.
- $i \in I$가 $f$의 **독재자**인 것은 정확히 모든 프로필 $p$에서 $f(p)$가 $A$에서 $p(i)$의 가장 좋은 대안일 때이다. 사회 선호 함수의 독재자와는 다른 종류의 함수에 대한 말이다.

프로필 $p$에 대하여, 모든 투표자 $i$에서 $i$에서의 값이 $\operatorname{Top}_S(p(i))$인 프로필을 $\operatorname{Top}_S(p)$로 쓴다.

다음이 성립한다. $f$는 사회 선택 함수이다.

1. (우월 전략으로 읽기) 프로필 $r$에 대하여, 모든 투표자의 전략의 집합이 $\operatorname{Pref}(A)$이고 투표자 $i$의 이득 함수가
   $$
   u_i^r(q) = |\{b \in A : f(q) \succ_i^r b\}|
   $$
   인 [[strategic-form-game|전략형 게임]]을 생각한다. $f$를 조작할 수 없는 것은 정확히, 모든 프로필 $r$과 모든 $i \in I$에 대하여 이 게임에서 $r(i)$가 투표자 $i$의 [[dominated-strategy|우월 전략]]일 때이다.
2. (바꾼 뒤의 비교) $f$를 조작할 수 없고 $f(L, p_{-i}) \ne f(p)$이면, $f(p) \succ_i^p f(L, p_{-i})$이고 $L$에서는 $f(L, p_{-i})$가 $f(p)$보다 앞선다.
3. (단조성) $f$를 조작할 수 없고 $p$, $q$가 프로필이며 $a = f(p)$라 하자. 모든 $i \in I$와 $b \in A$에 대하여 $a \succ_i^p b$이면 $a \succ_i^q b$일 때, $f(q) = a$이다.
4. (위로 옮긴 프로필) $f$를 조작할 수 없고 $S \subseteq A$라 하자. $f(q) \in S$인 프로필 $q$가 있으면, 모든 프로필 $p$에서 $f(\operatorname{Top}_S(p)) \in S$이다.
5. (조작할 수 없는 예)
   - (i) 상수함수는 조작할 수 없다. 독재자가 있는 사회 선택 함수는 조작할 수 없고 [[injective-surjective-bijective|전사]]이다. $|A| \ge 2$이면 사회 선택 함수의 독재자는 많아야 하나이다.
   - (ii) $a, b \in A$가 서로 다르고 $N$이 홀수라 하자. $|I_p(a, b)| > |I_p(b, a)|$이면 $f(p) = a$, 아니면 $f(p) = b$로 정한 함수는 조작할 수 없다. $N \ge 3$이면 이 함수에는 독재자가 없다.
6. (보르다 점수로 뽑기) $A$ 위의 선호 $\rhd$에 대하여, 보르다 점수가 가장 큰 대안 가운데 $\rhd$에서 가장 앞선 것을 $f_\rhd(p)$라 하자.
   - (i) $A = \{a, b, c, d\}$가 원소를 $4$개 갖고 $N = 3$이면, 어떤 $\rhd$에 대해서도 $f_\rhd$를 조작할 수 있다. $p(1)$, $p(2)$, $p(3)$이 목록 $abcd$, $abcd$, $bacd$이면 투표자 $3$이 목록 $bcda$로 조작한다.
   - (ii) $|A| \ge 3$이고 $N \ge 2$이면 $f_\rhd$는 전사이고 독재자가 없다.
:::

:::english
Preferences, lists, profiles, $p(i)$, $a \succ_i^p b$, $I_p(a, b)$, best alternatives, preferences with a set moved to the top $\operatorname{Top}_S(\succ)$, majority relations and Borda scores are those of the entry on social welfare functions and Condorcet's example. Let $A$ be a nonempty finite set of alternatives, $N$ a natural number, and $I = \{1, \dots, N\}$. The profile in which only the preference of voter $i$ is changed to $L$ is written $(L, p_{-i})$.

A function $f : \operatorname{Pref}(A)^N \to A$ is called a **social choice function**.

- If there are a profile $p$, a voter $i \in I$ and a preference $L \in \operatorname{Pref}(A)$ with
  $$
  f(L, p_{-i}) \succ_i^p f(p),
  $$
  we say that $f$ is **manipulable** and that voter $i$ manipulates $f$ at $p$ via $L$. If there are no such $p$, $i$, $L$, we say that $f$ is **strategy-proof**.
- $i \in I$ is a **dictator** of $f$ exactly when, for every profile $p$, $f(p)$ is the best alternative of $p(i)$ in $A$. This is said of a different kind of function from the dictator of a social welfare function.

For a profile $p$, we write $\operatorname{Top}_S(p)$ for the profile whose value at every voter $i$ is $\operatorname{Top}_S(p(i))$.

The following hold. Here $f$ is a social choice function.

1. (Reading it with dominant strategies) For a profile $r$, consider the strategic form game in which the strategy set of every voter is $\operatorname{Pref}(A)$ and the payoff function of voter $i$ is
   $$
   u_i^r(q) = |\{b \in A : f(q) \succ_i^r b\}|.
   $$
   Then $f$ is strategy-proof exactly when, for every profile $r$ and every $i \in I$, $r(i)$ is a dominant strategy of voter $i$ in this game.
2. (Comparison after a change) If $f$ is strategy-proof and $f(L, p_{-i}) \ne f(p)$, then $f(p) \succ_i^p f(L, p_{-i})$, and in $L$ the alternative $f(L, p_{-i})$ is ahead of $f(p)$.
3. (Monotonicity) Let $f$ be strategy-proof, $p$, $q$ profiles, and $a = f(p)$. If, for all $i \in I$ and $b \in A$, $a \succ_i^p b$ implies $a \succ_i^q b$, then $f(q) = a$.
4. (Profiles with a set moved to the top) Let $f$ be strategy-proof and $S \subseteq A$. If there is a profile $q$ with $f(q) \in S$, then $f(\operatorname{Top}_S(p)) \in S$ for every profile $p$.
5. (Examples that are strategy-proof)
   - (i) A constant function is strategy-proof. A social choice function with a dictator is strategy-proof and surjective. If $|A| \ge 2$, a social choice function has at most one dictator.
   - (ii) Let $a, b \in A$ be distinct and $N$ odd. The function defined by $f(p) = a$ if $|I_p(a, b)| > |I_p(b, a)|$ and $f(p) = b$ otherwise is strategy-proof. If $N \ge 3$, this function has no dictator.
6. (Choosing by Borda scores) For a preference $\rhd$ on $A$, let $f_\rhd(p)$ be the alternative that is furthest ahead in $\rhd$ among the alternatives with the largest Borda score.
   - (i) If $A = \{a, b, c, d\}$ has $4$ elements and $N = 3$, then $f_\rhd$ is manipulable for every $\rhd$. If $p(1)$, $p(2)$, $p(3)$ are the lists $abcd$, $abcd$, $bacd$, then voter $3$ manipulates it via the list $bcda$.
   - (ii) If $|A| \ge 3$ and $N \ge 2$, then $f_\rhd$ is surjective and has no dictator.
:::

## 직관

사회 선호 함수는 줄 하나를 돌려주었습니다. 사회 선택 함수는 대안 하나만 돌려줍니다. 투표자가 적어 낸 선호를 신고라고 부르면, 물음은 이렇습니다. 어떤 투표자가 참 선호가 아닌 것을 신고해서, 자기의 참 선호로 보아 더 좋은 대안이 뽑히게 할 수 있을까요? 그런 프로필과 투표자가 하나라도 있으면 조작할 수 있다고 합니다.

정의에서 $p$는 두 가지 구실을 합니다. $p(i)$는 투표자 $i$의 참 선호이면서, 바꾸기 전의 신고입니다. 비교하는 데 쓰는 순서는 끝까지 $p(i)$입니다. 여기서 "정직"은 신고한 것이 참 선호와 같다는 뜻일 뿐입니다. (1)은 조작할 수 없다는 것이, 남이 무엇을 신고하든 정직한 신고가 최적 대응이라는 말과 같음을 보입니다.

조작할 수 없으면 서로 다른 프로필에서의 값 사이에 관계가 생깁니다. 뽑힌 대안 $a$가 저마다의 줄에서 제 뒤에 있던 것들을 그대로 뒤에 두고 있으면, 다른 것을 어떻게 옮겨도 여전히 $a$가 뽑힙니다. 이것이 단조성입니다. 또 $S$의 대안이 뽑히는 프로필이 하나라도 있으면, 모든 사람이 $S$의 대안을 위로 올려 적었을 때 $S$의 대안이 뽑힙니다. 두 사실 모두 한 사람씩 신고를 바꾸면서 결과가 달라지는 순간을 보면 나옵니다. 그 순간에 조작이 생기기 때문입니다.

보르다 점수로 뽑는 규칙에서는 뽑히기를 바라지 않는 대안을 맨 뒤로 보내 점수를 깎을 수 있습니다. (6)의 (i)에서 투표자 $3$은 $b$를 가장 좋아하지만 둘째로 좋아하는 $a$가 뽑힙니다. $a$를 맨 뒤로 보내면 $a$의 점수가 $2$만큼 줄어 $b$가 뽑힙니다.

## 증명

**(1)의 증명.** 먼저 $x, y \in A$에 대하여
$$
\begin{aligned}
&|\{b \in A : x \succ_i^r b\}| \\
&\quad > |\{b \in A : y \succ_i^r b\}|
\end{aligned}
$$
인 것은 정확히 $x \succ_i^r y$일 때임을 본다. $x \succ_i^r y$이면 추이성에 의해 오른쪽 집합은 왼쪽 집합에 포함되고 $y$는 왼쪽에만 들므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 부등식이 성립한다. $x = y$이면 두 수가 같고, $y \succ_i^r x$이면 부등식이 거꾸로이다.

따라서 $r(i)$가 우월 전략이 아닌 것은, 어떤 $L \in \operatorname{Pref}(A)$와 남의 신고 $t$에 대하여 $f(L, t) \succ_i^r f(r(i), t)$라는 말이다. 그런 $r$, $i$, $L$, $t$가 있으면 $p = (r(i), t)$로 둔다. $p(i) = r(i)$이고 $p_{-i} = t$이므로 $f(L, p_{-i}) \succ_i^p f(p)$이고, $f$를 조작할 수 있다. 거꾸로 투표자 $i$가 $p$에서 $L$로 $f$를 조작하면, $r = p$, $t = p_{-i}$로 두어 $r(i)$가 우월 전략이 아니다.

**(2)의 증명.** $f(L, p_{-i}) \succ_i^p f(p)$이면 $i$가 $p$에서 조작하므로 그렇지 않다. 두 대안이 다르므로 $f(p) \succ_i^p f(L, p_{-i})$이다. $p' = (L, p_{-i})$로 두면 $p'(i) = L$이고 $(p(i), p'_{-i}) = p$이다. 앞의 것을 $p'$과 $p(i)$에 쓰면 $L$에서 $f(p')$이 $f(p)$보다 앞선다.

**(3)의 증명.** $k \in \{0, 1, \dots, N\}$마다, $i \le k$에서는 $q(i)$이고 $i > k$에서는 $p(i)$인 프로필을 $p^{(k)}$라 하자. $p^{(0)} = p$이고 $p^{(N)} = q$이다. $k$에 대한 [[mathematical-induction|귀납법]]으로 $f(p^{(k)}) = a$임을 보인다. $k = 0$이면 가정이다. $k \ge 1$이고 $f(p^{(k-1)}) = a$라 하자. $p^{(k)}$는 $p^{(k-1)}$에서 투표자 $k$의 선호만 $p(k)$에서 $q(k)$로 바꾼 것이다. $c = f(p^{(k)}) \ne a$라 하면, (2)에 의해 $p(k)$에서 $a$가 $c$보다 앞서고 $q(k)$에서 $c$가 $a$보다 앞선다. 그런데 $a \succ_k^p c$이면 가정에 의해 $a \succ_k^q c$이므로 모순이다. 따라서 $f(p^{(k)}) = a$이다. $k = N$이면 $f(q) = a$이다.

**(4)의 증명.** $k \in \{0, 1, \dots, N\}$마다, $i \le k$에서는 $\operatorname{Top}_S(p(i))$이고 $i > k$에서는 $q(i)$인 프로필을 $q^{(k)}$라 하자. $k$에 대한 귀납법으로 $f(q^{(k)}) \in S$임을 보인다. $q^{(0)} = q$이므로 $k = 0$이면 가정이다. $k \ge 1$이고 $x = f(q^{(k-1)}) \in S$라 하자. $y = f(q^{(k)}) \notin S$라 하면 $x \ne y$이다. $q^{(k)}$는 $q^{(k-1)}$에서 투표자 $k$의 선호만 $\operatorname{Top}_S(p(k))$로 바꾼 것이므로, (2)에 의해 $\operatorname{Top}_S(p(k))$에서 $y$가 $x$보다 앞선다. 그런데 $x \in S$, $y \notin S$이므로 $\operatorname{Top}_S(p(k))$에서는 $x$가 앞서고, 모순이다. 따라서 $f(q^{(k)}) \in S$이다. $q^{(N)} = \operatorname{Top}_S(p)$이다.

**(5)의 증명.** (i) 상수함수에서는 $f(L, p_{-i}) = f(p)$이고, 같은 대안은 자기보다 앞서지 않는다. $j$가 $f$의 독재자라 하자. $i \ne j$이면 $(L, p_{-i})(j) = p(j)$이므로 값이 바뀌지 않고, $i = j$이면 $f(p)$가 $p(j)$의 가장 좋은 대안이므로 그보다 앞서는 대안이 없다. 따라서 조작할 수 없다. $x \in A$이면 $x$가 첫째인 목록을 $j$에게 준 프로필의 값이 $x$이므로 전사이다. $|A| \ge 2$이고 $i \ne j$가 모두 독재자이면, $i$에게는 $x$가 첫째인 목록을, $j$에게는 $x$와 다른 $y$가 첫째인 목록을 준 프로필에서 값이 $x$이면서 $y$가 되어 모순이다.

(ii) $N$이 홀수이므로 사회 선호 함수 항목의 (4)의 (i)에 의해 $|I_p(a, b)|$와 $|I_p(b, a)|$ 가운데 정확히 하나가 더 크다. 그래서 $a$와 $b$는 정의에서 같은 구실을 한다. $f(p) = b$이고 투표자 $i$가 $f(L, p_{-i}) = a$가 되게 하여 $p$에서 조작한다고 하자. $a \succ_i^p b$이므로 $i \in I_p(a, b)$이다. $q = (L, p_{-i})$로 두면, $i$가 아닌 투표자의 선호가 그대로이고 $i$는 이미 $I_p(a, b)$에 들어 있으므로 $I_q(a, b) \subseteq I_p(a, b)$이고 $I_p(b, a) \subseteq I_q(b, a)$이다. 따라서
$$
\begin{aligned}
|I_q(a, b)| &\le |I_p(a, b)| \\
&< |I_p(b, a)| \le |I_q(b, a)|
\end{aligned}
$$
이고 $f(q) = b$이다. 이것은 $f(q) = a$와 어긋난다. $f(p) = a$일 때도 $a$와 $b$를 바꾸어 같은 방법으로 보인다. 값은 $a$와 $b$뿐이므로 조작할 수 없다.

$N \ge 3$이라 하자. 투표자 $i$에게 $a$가 첫째인 목록을, 나머지에게 $b$가 첫째인 목록을 주면 $|I_p(b, a)| = N - 1 > 1 = |I_p(a, b)|$이므로 $f(p) = b$이고, $b$는 $p(i)$의 가장 좋은 대안이 아니다. 따라서 $i$는 독재자가 아니다.

**(6)의 증명.** 사회 선호 함수 항목의 (5)의 $\Phi_\rhd$로 말하면, $f_\rhd(p)$는 선호 $\Phi_\rhd(p)$의 $A$에서 가장 좋은 대안이다.

(i) $p$에서 $a$의 점수는 $3 + 3 + 2 = 8$, $b$는 $2 + 2 + 3 = 7$, $c$는 $1 + 1 + 1 = 3$, $d$는 $0$이므로 $f_\rhd(p) = a$이다. 투표자 $3$의 선호를 $bcda$로 바꾸면 $a$는 $3 + 3 + 0 = 6$, $b$는 $2 + 2 + 3 = 7$, $c$는 $1 + 1 + 2 = 4$, $d$는 $0 + 0 + 1 = 1$이므로 값이 $b$이다. $p(3)$은 $bacd$이므로 $b \succ_3^p a$이다. 두 프로필에서 점수가 가장 큰 대안이 하나뿐이므로 $\rhd$와 상관없다.

(ii) $x \in A$라 하자. 모든 투표자의 목록에서 $x$가 첫째이면, $\Phi_\rhd$가 만장일치 조건을 만족하므로 $\Phi_\rhd(p)$에서 $x$가 다른 모든 대안보다 앞선다. 따라서 $f_\rhd(p) = x$이고 $f_\rhd$는 전사이다. $i \in I$라 하고 서로 다른 $a, b \in A$를 잡아, $p(i)$를 $a$가 첫째, $b$가 둘째인 목록으로, 나머지 투표자의 선호를 $b$가 첫째이고 $a$가 마지막인 목록으로 둔다. $m = |A|$로 쓰면 $a$의 점수는 $m - 1$이고 $b$의 점수는 $(m - 2) + (N - 1)(m - 1) \ge 2m - 3 > m - 1$이다. 그러므로 $f_\rhd(p) \ne a$이고, $a$는 $p(i)$의 가장 좋은 대안이므로 $i$는 독재자가 아니다.

## 예시와 반례

:::example[단조성을 쓰는 프로필]
$A = \{a, b, c\}$, $N = 2$이고 $f$를 조작할 수 없으며, $p(1) = abc$, $p(2) = cab$에서 $f(p) = a$라 합시다. $q(1) = acb$이고 $q(2) = acb$이면 $f(q) = a$입니다. 투표자 $1$은 $p$에서 $a$를 $b$, $c$보다 좋아하고 $q$에서도 그렇습니다. 투표자 $2$는 $p$에서 $a$를 $b$보다만 좋아하는데 $q$에서도 $a$를 $b$보다 좋아합니다. $q(2)$에서 $a$가 $c$를 앞지른 것은 조건을 깨지 않습니다.
:::

:::counterexample[보르다 점수로 뽑을 때 깨지는 단조성]
$A = \{a, b, c\}$, $N = 5$에서 투표자 $1$, $2$, $3$의 선호가 $p$와 $q$에서 모두 $abc$이고, 투표자 $4$, $5$의 선호가 $p$에서 $bca$, $q$에서 $bac$라 합시다. 사회 선호 함수 항목의 (5)의 (iii)의 증명에서 계산한 점수로 $f_\rhd(p) = b$이고 $f_\rhd(q) = a$입니다. 투표자마다 $p$에서 $b$보다 뒤에 있던 대안은 $q$에서도 $b$보다 뒤에 있는데, 값이 $b$에서 $a$로 바뀌었습니다. (3)에 의해 이 $f_\rhd$는 조작할 수 있습니다.
:::

## 확인 질문

:::check[(4)에서 $f$의 값 가운데 $S$의 원소가 있다는 가정을 빼면 어떻게 됩니까?]
성립하지 않을 수 있습니다. $f$가 값이 늘 $a$인 상수함수이고 $S = \{b\}$, $b \ne a$이면, $f$는 조작할 수 없지만 $f(\operatorname{Top}_S(p)) = a \notin S$입니다. $S = \emptyset$이면 가정을 만족하는 $q$가 없습니다.
:::

:::check[$|A| = 1$이면 조작할 수 있는 사회 선택 함수가 있습니까?]
없습니다. 사회 선택 함수가 상수함수 하나뿐이기 때문입니다. 이때는 모든 투표자가 독재자입니다. 그래서 (5)의 (i)의 마지막 문장에 $|A| \ge 2$라는 가정이 있습니다.
:::
