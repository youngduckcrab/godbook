---
title: 애로 정리
title_en: Arrow's Impossibility Theorem
aliases: [애로의 정리, 애로의 불가능성 정리, 결정 집합, Arrow's theorem, Arrow's impossibility theorem, decisive set]
kind: theorem
field: game-theory
msc: ["91B14"]
level: undergrad
summary: 대안이 셋 이상이고 투표자가 유한 명일 때, 만장일치 조건과 독립 조건을 만족하는 사회 선호 함수에는 독재자가 정확히 하나 있다는 애로 정리를 증명한다. 두 대안의 순서를 정하는 투표자의 집합이 모든 대안 쌍에 대해 같다는 것을 보이고 그런 집합을 원소 하나까지 줄인다. 대안의 수와 두 조건을 뺄 수 없다는 예도 보인다.
requires: [social-welfare-function, finite-set, number-of-elements-is-unique, subset-of-finite-set, well-ordering-principle, partial-order]
proof: full
sources:
  - ref: bonifacio-arrow-theorem
    loc: "1 Introduction, p.1–2; 2 Preliminaries, p.2–3; 3 Dictatorial profiles and Arrow’s theorem, Lemma 1, p.3–4, Theorem 1, p.5–6; 4 Final Remarks, p.6–7"
    checked: original
    note: "진술은 (4)와 같다. 출처는 사람이 둘 이상이라고 두고, 이 항목은 N = 1 도 허락한다. 증명은 다르다. 출처는 사회 선호가 어떤 사람의 선호와 같고 다른 사람들이 혼자서는 그것을 바꾸지 못하는 프로필을 'dictatorial profile' 이라 하고, 모든 프로필이 그러면 독재자가 있다는 Lemma 1 을 거쳐 증명한다. 이 항목은 결정 집합을 쓴다. 독재자가 있으면 두 조건을 만족한다는 방향은 p.5 의 Theorem 1 앞에 있다. p.7 은 Lemma 1 에 사람이 유한 명이라는 것이 쓰인다고 적고, 확인 질문 '증명에서 투표자가 유한 명이라는 것은 어디에 쓰입니까?' 와 같은 물음이다."
  - ref: afp-games-and-social-choice
    loc: "thys/SenSocialChoice/Arrow.thy:15–25, 101–112, 210–216, 341–391, 393–416, 420–468, 470–538, 620–642; thys/ArrowImpossibilityGS/Thys/Arrow_Order.thy:8–15, 119–128, 152–153"
    checked: original
    note: "Arrow.thy 는 센의 책을 따른 증명이고 동순위를 허락하는 선호를 다룬다. 두 대안에 대해 'semidecisive' 인 한 사람이 모든 대안 쌍에 대해 그렇고 따라서 독재자라는 것이 앞부분이다. 거기서 셋째 대안을 하나 더 놓고 만장일치를 써서 대안을 하나씩 바꾸는 것(decisive1, decisive2)이 (2)의 증명과 같은 방법이다. 원소가 가장 적은 semidecisive 집합을 잡아 한 사람을 떼어 내는 뒷부분의 프로필(sd_exists_witness)은 세 무리에게 xyz, zxy, yzx 를 주고, 이것은 이 항목의 (3)의 프로필과 같다. 이 항목은 한 사람이 아니라 투표자의 집합에 대해 (2)를 먼저 증명하고 그 뒤에 줄이므로 차례가 다르다. 동순위가 없어서 (1)이 semidecisive 와 모든 프로필에 대한 조건을 하나로 만든다. Arrow_Order.thy 는 엄격한 전순서만 다루는 다른 증명이고, 대안의 집합이 무한이어도 된다고 적는다."
  - ref: ninjbat-gibbard-satterthwaite
    loc: "3 The proof, Lemma 3.3 (Contraction), PDF 쪽 p.4; 4 Final Remarks, PDF 쪽 p.4–5"
    checked: original
    note: "기버드–새터스웨이트 정리를 결정 집합으로 직접 증명하는 글이다. 결정 집합을 줄이는 Lemma 3.3 이 센의 애로 정리 증명의 'group contraction' 보조정리에 대응한다고 p.4 에 적혀 있다. (3)이 그 보조정리의 애로 정리 쪽 꼴이다."
  - ref: livson-prokopenko-condorcet-arrow
    loc: "2.1 Arrow’s Impossibility Theorem, Theorem 2.1.2, p.3; 2.2 Condorcet’s Paradox, p.3"
    checked: original
    note: "동순위를 허락한 꼴로 진술한다. 다수결이 추이성 말고 나머지 조건을 만족한다는 말이 2.2절 끝에 있고, 반례 '대안이 셋일 때의 다수결' 이 그것이다."
  - ref: knight-game-theory-class-site
    loc: "Social Choice, src/class-notes/social-choice.md:80–88; src/solutions/social-choice.md:178–232"
    checked: original
    note: "정리의 진술이 강의 메모에 증명 없이 있다. 보르다 점수가 독립 조건을 만족하지 않는 다른 프로필(열두 사람)이 풀이에 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
선호, 목록, 프로필 $p$, $I_p(a, b)$, 사회 선호 함수 $\Phi$, $a \succ_\Phi^p b$, 만장일치 조건, 독립 조건, 독재자는 [[social-welfare-function|사회 선호 함수와 콩도르세의 예]]의 것이다. $A$는 유한한 대안의 집합, $N$은 자연수, $I = \{1, \dots, N\}$이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

(1)–(4)에서 $\Phi : \operatorname{Pref}(A)^N \to \operatorname{Pref}(A)$는 만장일치 조건과 독립 조건을 만족하는 사회 선호 함수라 하자.

**결정 집합.** $a, b \in A$이고 $a \ne b$일 때, $I_p(a, b) = G$인 모든 프로필 $p$에서 $a \succ_\Phi^p b$인 $G \subseteq I$ 전체의 집합을 $\mathcal{D}_{a,b}$로 쓴다. 서로 다른 모든 $a, b \in A$에 대하여 $G \in \mathcal{D}_{a,b}$일 때 $G$를 $\Phi$의 **결정 집합**(decisive set)이라 한다.

1. (프로필 하나로 충분하다) $a, b \in A$이고 $a \ne b$, $G \subseteq I$라 하자.
   - (i) $I_p(a, b) = G$인 프로필 $p$가 있다. 그런 프로필 가운데 하나에서라도 $a \succ_\Phi^p b$이면 $G \in \mathcal{D}_{a,b}$이다.
   - (ii) $I \in \mathcal{D}_{a,b}$이고 $\emptyset \notin \mathcal{D}_{a,b}$이다.
2. (번지기) $|A| \ge 3$이라 하자. $G \subseteq I$가 서로 다른 어떤 $a, b \in A$에 대하여 $G \in \mathcal{D}_{a,b}$이면 $G$는 결정 집합이다.
3. (줄이기) $|A| \ge 3$이라 하자. $G$가 결정 집합이고 $G = G_1 \cup G_2$, $G_1 \cap G_2 = \emptyset$이면, $G_1$과 $G_2$ 가운데 적어도 하나는 결정 집합이다.
4. (애로 정리) $|A| \ge 3$이면 $\Phi$의 독재자가 정확히 하나 있다.
5. (독재자와 두 조건) $|A| \ge 3$이면, 사회 선호 함수가 만장일치 조건과 독립 조건을 모두 만족하는 것은 정확히 독재자가 있을 때이다.
6. (가정이 필요하다) 다음 사회 선호 함수에는 독재자가 없다.
   - (i) ($|A| \ge 3$을 뺄 때) $|A| = 2$이고 $N \ge 3$이 홀수일 때 프로필에 다수결 관계를 대응시키는 함수. 만장일치 조건과 독립 조건을 만족한다.
   - (ii) (독립 조건을 뺄 때) $|A| \ge 3$이고 $N \ge 2$일 때, $A$ 위의 선호 $\rhd$로 동점을 가른 보르다 점수의 함수 $\Phi_\rhd$. 만장일치 조건을 만족한다.
   - (iii) (만장일치 조건을 뺄 때) $|A| \ge 2$이고 $L$이 $A$ 위의 선호일 때, 값이 늘 $L$인 함수. 독립 조건을 만족한다.
:::

:::english
Preferences, lists, profiles $p$, the sets $I_p(a, b)$, social welfare functions $\Phi$, the notation $a \succ_\Phi^p b$, the unanimity condition, the independence condition and dictators are those of the entry on social welfare functions and Condorcet's example. Let $A$ be a finite set of alternatives, $N$ a natural number, and $I = \{1, \dots, N\}$. The number of elements $|A|$ is that of its entry.

In (1)–(4) let $\Phi : \operatorname{Pref}(A)^N \to \operatorname{Pref}(A)$ be a social welfare function satisfying the unanimity condition and the independence condition.

**Decisive sets.** For $a, b \in A$ with $a \ne b$, we write $\mathcal{D}_{a,b}$ for the set of all $G \subseteq I$ such that $a \succ_\Phi^p b$ for every profile $p$ with $I_p(a, b) = G$. If $G \in \mathcal{D}_{a,b}$ for all distinct $a, b \in A$, we call $G$ a **decisive set** of $\Phi$.

1. (One profile is enough) Let $a, b \in A$ with $a \ne b$, and $G \subseteq I$.
   - (i) There is a profile $p$ with $I_p(a, b) = G$. If $a \succ_\Phi^p b$ for even one such profile, then $G \in \mathcal{D}_{a,b}$.
   - (ii) $I \in \mathcal{D}_{a,b}$ and $\emptyset \notin \mathcal{D}_{a,b}$.
2. (Spreading) Let $|A| \ge 3$. If $G \subseteq I$ satisfies $G \in \mathcal{D}_{a,b}$ for some distinct $a, b \in A$, then $G$ is a decisive set.
3. (Shrinking) Let $|A| \ge 3$. If $G$ is a decisive set and $G = G_1 \cup G_2$ with $G_1 \cap G_2 = \emptyset$, then at least one of $G_1$ and $G_2$ is a decisive set.
4. (Arrow's theorem) If $|A| \ge 3$, then $\Phi$ has exactly one dictator.
5. (Dictators and the two conditions) If $|A| \ge 3$, a social welfare function satisfies both the unanimity condition and the independence condition exactly when it has a dictator.
6. (The assumptions are needed) The following social welfare functions have no dictator.
   - (i) (Without $|A| \ge 3$) For $|A| = 2$ and odd $N \ge 3$, the function sending a profile to its majority relation. It satisfies the unanimity condition and the independence condition.
   - (ii) (Without the independence condition) For $|A| \ge 3$ and $N \ge 2$, the function $\Phi_\rhd$ of Borda scores with ties broken by a preference $\rhd$ on $A$. It satisfies the unanimity condition.
   - (iii) (Without the unanimity condition) For $|A| \ge 2$ and a preference $L$ on $A$, the function whose value is always $L$. It satisfies the independence condition.
:::

## 직관

독립 조건이 있으면, $a$와 $b$ 가운데 누가 앞서는지는 "$a$를 $b$보다 좋아하는 사람이 정확히 누구누구인가"만 보고 정해집니다. 그래서 물음을 사람의 집합에 대한 것으로 바꿀 수 있습니다. 정확히 $G$에 든 사람만 $a$를 $b$보다 좋아할 때 사회도 $a$를 앞에 두면, $G$가 $a$, $b$의 순서를 정한다고 보는 것입니다.

대안이 둘뿐이면 여기서 끝입니다. 대안이 셋 이상이면 사회 선호가 추이적이어야 한다는 것이 힘을 냅니다. $a$가 $b$보다 앞서고 $b$가 $c$보다 앞서면 $a$가 $c$보다 앞서야 하므로, $a$, $b$의 순서를 정하는 집합은 $a$, $c$의 순서도 정하게 됩니다. 이렇게 번져 나가면 어느 두 대안을 골라도 같은 집합들이 순서를 정합니다.

다음은 콩도르세의 예와 같은 세 무리입니다. 결정 집합 $G$를 두 무리로 나누고 나머지 사람을 셋째 무리로 하여 $abc$, $cab$, $bca$를 갖게 합니다. 사회는 $a$를 $b$ 앞에 둡니다. 그런데 $c$를 어디에 놓든, $G$의 두 무리 가운데 한쪽만의 뜻을 따르게 됩니다. $G$보다 작은 집합이 결정 집합이 되는 것입니다. 투표자가 유한 명이므로 이렇게 줄이면 한 사람만 남습니다.

이 정리는 정한 두 조건을 만족하는 함수가 어떤 것인지를 말합니다. 프로필 하나하나에서 무엇이 일어나는지, 다른 조건을 정하면 어떤 함수가 있는지는 다른 물음입니다.

## 증명

:::idea
독립 조건 덕분에 두 대안의 사회 순서는 투표자의 부분집합으로 정해진다. 셋째 대안을 끼워 넣고 추이성을 쓰면 그 부분집합들의 모임이 모든 대안 쌍에 대해 같고, 결정 집합을 둘로 나누면 한쪽이 다시 결정 집합이다. 원소가 가장 적은 결정 집합은 한 사람이고, 그 사람이 독재자이다.
:::

:::hint
$G \in \mathcal{D}_{a,b}$일 때, $G$의 사람은 $a$, $b$, $c$ 차례로, 나머지 사람은 $b$, $c$, $a$ 차례로 적은 프로필에서 사회 선호가 어떻게 되는지 보라.
:::

:::hint
결정 집합 $G$를 $G_1$, $G_2$로 나누고, 세 무리에게 $abc$, $cab$, $bca$를 주라. 사회 선호에서 $c$가 $a$의 앞에 있을 때와 뒤에 있을 때를 나누어 보라.
:::

:::hint
$\{i\}$가 결정 집합이고 $a \succ_i^p b$이면, $a$와 $b$에 대한 각 사람의 순서를 바꾸지 않고 셋째 대안 $c$를 옮겨서 $a \succ c$는 $i$만, $c \succ b$는 모두가 갖게 하라.
:::

:::proof
**프로필을 적는 방법.** 아래에서 서로 다른 대안 몇 개를 목록으로 적은 "$abc$"는, $a$, $b$, $c$를 이 차례로 앞에 놓고 나머지 대안을 그 뒤에 미리 정해 둔 한 가지 차례로 놓은 선호를 뜻한다. $A$의 나머지 대안의 자리는 어느 투표자에게나 같고, 증명에 쓰이지 않는다.

**(1)의 증명.** (i) $G$의 투표자에게 $ab$, 나머지 투표자에게 $ba$를 주면 $I_p(a, b) = G$이다. $I_p(a, b) = G$이고 $a \succ_\Phi^p b$라 하자. $I_q(a, b) = G$인 프로필 $q$마다 $I_p(a, b) = I_q(a, b)$이므로 독립 조건에 의해 $a \succ_\Phi^q b$이다. 곧 $G \in \mathcal{D}_{a,b}$이다.

(ii) 만장일치 조건이 $I \in \mathcal{D}_{a,b}$라는 말이다. $I_p(a, b) = \emptyset$인 프로필 $p$를 (i)로 하나 잡으면 $I_p(b, a) = I$이므로 만장일치 조건에 의해 $b \succ_\Phi^p a$이고, 따라서 $a \succ_\Phi^p b$가 아니다. 곧 $\emptyset \notin \mathcal{D}_{a,b}$이다.

**(2)의 증명.** 먼저 $a$, $b$, $c$가 서로 다른 대안이고 $G \in \mathcal{D}_{a,b}$일 때 다음 둘을 보인다.

- (가) $G \in \mathcal{D}_{a,c}$이다. $G$의 투표자에게 $abc$, 나머지에게 $bca$를 준 프로필을 $p$라 하자. $I_p(a, b) = G$이므로 $a \succ_\Phi^p b$이다. $I_p(b, c) = I$이므로 만장일치 조건에 의해 $b \succ_\Phi^p c$이다. 추이성에 의해 $a \succ_\Phi^p c$이다. $I_p(a, c) = G$이므로 (1)의 (i)에 의해 $G \in \mathcal{D}_{a,c}$이다.
- (나) $G \in \mathcal{D}_{c,b}$이다. $G$의 투표자에게 $cab$, 나머지에게 $bca$를 준 프로필을 $p$라 하자. $I_p(c, a) = I$이므로 $c \succ_\Phi^p a$이고, $I_p(a, b) = G$이므로 $a \succ_\Phi^p b$이다. 추이성에 의해 $c \succ_\Phi^p b$이다. $I_p(c, b) = G$이므로 $G \in \mathcal{D}_{c,b}$이다.

곧 $G \in \mathcal{D}_{a,b}$이면, 순서쌍의 둘째 대안을 $a$, $b$와 다른 대안으로 바꾸어도 되고 첫째 대안을 $a$, $b$와 다른 대안으로 바꾸어도 된다. 이제 $x, y \in A$이고 $x \ne y$라 하자. $G \in \mathcal{D}_{x,y}$임을 보인다.

- $x = a$이면, $y = b$이거나, $y \notin \{a, b\}$이고 (가)를 쓴다.
- $x \ne a$이고 $y = b$이면, $x \notin \{a, b\}$이므로 (나)를 쓴다.
- $x \notin \{a, b\}$이고 $y \ne b$이면, (나)로 $G \in \mathcal{D}_{x,b}$를 얻는다. $y \notin \{x, b\}$이므로 (가)로 둘째 대안을 $y$로 바꾼다. $y = a$여도 된다.
- $x = b$이고 $y \notin \{a, b\}$이면, (가)로 $G \in \mathcal{D}_{a,y}$를 얻는다. $b \notin \{a, y\}$이므로 (나)로 첫째 대안을 $b$로 바꾼다.
- $x = b$이고 $y = a$이면, $|A| \ge 3$이므로 $c \notin \{a, b\}$인 대안 $c$가 있다. 바로 앞의 경우에 의해 $G \in \mathcal{D}_{b,c}$이다. $a \notin \{b, c\}$이므로 (가)로 둘째 대안을 $a$로 바꾼다.

$x \ne a$이면 $x = b$이거나 $x \notin \{a, b\}$이므로 이것이 모든 경우이다.

**(3)의 증명.** 서로 다른 대안 $a$, $b$, $c$를 잡고, $G_1$의 투표자에게 $abc$, $G_2$의 투표자에게 $cab$, $I - G$의 투표자에게 $bca$를 준 프로필을 $p$라 하자. 그러면
$$
\begin{aligned}
I_p(a, b) &= G_1 \cup G_2 = G, \\
I_p(a, c) &= G_1, \\
I_p(c, b) &= G_2
\end{aligned}
$$
이다. $G$가 결정 집합이므로 $a \succ_\Phi^p b$이다. $a \succ_\Phi^p c$이면 (1)의 (i)에 의해 $G_1 \in \mathcal{D}_{a,c}$이고, (2)에 의해 $G_1$은 결정 집합이다. 아니면 $\Phi(p)$가 엄격한 전순서이므로 $c \succ_\Phi^p a$이고, 추이성에 의해 $c \succ_\Phi^p b$이다. 이때 $G_2 \in \mathcal{D}_{c,b}$이고, (2)에 의해 $G_2$는 결정 집합이다.

**(4)의 증명.** *원소가 하나인 결정 집합이 있다.* (1)의 (ii)에 의해 $I$는 결정 집합이고 $\emptyset$은 결정 집합이 아니다. $I$의 부분집합은 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이므로, 결정 집합의 원소의 개수 전체는 공집합이 아닌 자연수의 집합이다. [[well-ordering-principle|정렬 원리]]의 2에 의해 원소의 개수 $g$가 가장 작은 결정 집합 $G$가 있다. $g \ge 2$라 하고 $i \in G$를 잡으면, $G$는 서로소인 $\{i\}$와 $G - \{i\}$의 합집합이다. (3)에 의해 둘 가운데 하나가 결정 집합인데, 원소의 개수가 각각 $1$과 $g - 1$로 모두 $g$보다 작아 모순이다. 따라서 $g = 1$이고, $\{i\}$가 결정 집합인 $i \in I$가 있다.

*$i$는 독재자이다.* $p$를 프로필이라 하고 $a \succ_i^p b$라 하자. $H = I_p(a, b)$로 두면 $i \in H$이다. $c \notin \{a, b\}$인 대안 $c$를 잡고, 다음 프로필 $q$를 생각한다. $i$에게 $acb$, $H - \{i\}$의 투표자에게 $cab$, $I - H$의 투표자에게 $cba$를 준다. 그러면
$$
\begin{aligned}
I_q(a, b) &= H, \\
I_q(a, c) &= \{i\}, \\
I_q(c, b) &= I
\end{aligned}
$$
이다. $\{i\}$가 결정 집합이므로 $a \succ_\Phi^q c$이고, 만장일치 조건에 의해 $c \succ_\Phi^q b$이다. 추이성에 의해 $a \succ_\Phi^q b$이고, $I_p(a, b) = I_q(a, b)$이므로 독립 조건에 의해 $a \succ_\Phi^p b$이다.

이로써 $p(i) \subseteq \Phi(p)$이다. $(x, y) \in \Phi(p)$인데 $(x, y) \notin p(i)$라 하면, $x \ne y$이므로 $(y, x) \in p(i) \subseteq \Phi(p)$이다. 이것은 [[partial-order|부분순서와 전순서]]의 (2)에 의해 $(x, y)$와 $(y, x)$가 함께 $\Phi(p)$에 들 수 없다는 것과 어긋난다. 따라서 $\Phi(p) = p(i)$이다. $p$가 임의이므로 $i$는 독재자이다.

*하나뿐이다.* 사회 선호 함수 항목의 (3)의 (ii)이다.

**(5)의 증명.** 두 조건을 만족하면 (4)에 의해 독재자가 있다. 독재자 $i$가 있으면 모든 $p$에서 $\Phi(p) = p(i)$이므로 사회 선호 함수 항목의 (3)의 (i)에 의해 두 조건을 만족한다.

**(6)의 증명.** (i)은 사회 선호 함수 항목의 (4)의 (ii)이고, (ii)는 그 항목의 (5)의 (i), (ii)이다. (iii) $a \succ_\Phi^p b$인지가 $p$와 상관없이 $(a, b) \in L$인지로 정해지므로 독립 조건을 만족한다. $L$의 거꾸로 된 관계 $L'$은 선호이고 $|A| \ge 2$이므로 $L' \ne L$이다. 모든 투표자의 선호가 $L'$인 프로필 $p$에서 모든 $i$에 대하여 $\Phi(p) = L \ne L' = p(i)$이므로 독재자가 없다.
:::

## 예시와 반례

:::example[투표자가 두 명일 때 결정 집합]
$N = 2$이고 투표자 $1$이 독재자이면 $\mathcal{D}_{a,b}$는 어느 $a$, $b$에서나 $\{\{1\}, \{1, 2\}\}$입니다. $\{1\}$은 결정 집합이고 $\{2\}$는 아닙니다. (3)을 $G = \{1, 2\}$, $G_1 = \{1\}$, $G_2 = \{2\}$에 쓰면 둘 가운데 하나가 결정 집합이라고 하는데, 여기서는 $G_1$입니다. $|A| = 3$이고 $N = 2$일 때 만장일치 조건과 독립 조건을 만족하는 사회 선호 함수는 (4)에 의해 투표자 $1$이나 $2$의 선호를 그대로 돌려주는 둘뿐입니다.
:::

:::counterexample[대안이 셋일 때의 다수결]
$|A| = 3$, $N = 3$이고 프로필에 다수결 관계 $M_p$를 대응시키면, 서로 다른 두 대안마다 정확히 한쪽이 앞서고 두 조건에 적힌 문장도 성립합니다. 독재자도 없습니다. 그러나 콩도르세의 프로필에서 $M_p$가 추이적이지 않으므로 이것은 사회 선호 함수가 아닙니다. 증명에서 추이성은 (가)와 (나), (3), (4)에서 모두 쓰였습니다.
:::

:::counterexample[대안이 둘일 때 줄어들지 않는 결정 집합]
$|A| = 2$, $N = 3$일 때의 다수결에서는 원소가 $2$개 이상인 부분집합이 결정 집합이고, 원소가 하나인 것은 결정 집합이 아닙니다. 결정 집합 $\{1, 2\}$를 $\{1\}$과 $\{2\}$로 나누면 어느 쪽도 결정 집합이 아니므로 (3)이 성립하지 않습니다. (3)의 증명에는 셋째 대안 $c$가 필요합니다.
:::

## 확인 질문

:::check[$N = 1$이고 $|A| \ge 3$이면 애로 정리는 무엇을 말합니까?]
만장일치 조건과 독립 조건을 만족하는 사회 선호 함수는 $\Phi(p) = p(1)$ 하나뿐이라는 말입니다. 이 경우에는 만장일치 조건만으로 충분합니다. $a \succ_1^p b$이면 $I_p(a, b) = \{1\} = I$이므로 $a \succ_\Phi^p b$이고, 증명의 마지막 부분처럼 $\Phi(p) = p(1)$이 됩니다. 이때는 대안이 둘이어도 같은 결론을 얻습니다.
:::

:::check[증명에서 투표자가 유한 명이라는 것은 어디에 쓰입니까?]
원소의 개수가 가장 적은 결정 집합을 잡는 곳입니다. 결정 집합을 줄이는 (3)은 투표자의 집합이 무한이어도 같은 증명이 통하지만, 한 원소까지 줄어드는 것은 개수가 자연수이고 줄일 때마다 작아지기 때문입니다.
:::
