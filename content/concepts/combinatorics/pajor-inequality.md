---
title: 파조르 부등식
title_en: Pajor's Inequality
aliases: [파조르의 부등식, Pajor inequality, sandwich theorem for shattered sets]
kind: theorem
field: combinatorics
msc: ["05D05"]
level: undergrad
summary: 유한집합 A 의 부분집합들의 모임 𝓕 의 원소의 개수는 𝓕 가 부수는 A 의 부분집합의 개수를 넘지 않는다. A 의 원소의 개수에 관한 귀납법으로 증명하고, 𝓕 가 부분집합에 대하여 닫혀 있으면 등호가 성립함을 보인다.
requires: [shattering-and-growth-function, power-set, number-of-elements-is-unique, number-of-functions, mathematical-induction, sum-over-a-finite-set]
proof: full
sources:
  - ref: mathlib4-shattering-and-rkhs
    loc: "Finset.card_le_card_shatterer, Shatter.lean:113–155; Finset.shatterer_eq, Shatter.lean:96–101"
    checked: original
    note: "card_le_card_shatterer 가 (1)이다. 이 파일은 Pajor 의 이름을 붙여 부른다. 원소 하나를 포함하는 집합과 포함하지 않는 집합으로 모임을 나누어 귀납법을 쓴다. 이 항목은 원소 하나를 지운 집합들의 모임과, 지우기 전의 두 집합이 모두 있던 것들의 모임으로 나눈다. shatterer_eq 는 부서지는 집합의 모임이 처음 모임과 같은 것과 처음 모임이 부분집합에 대하여 닫힌 것이 같다는 것이고, (2)는 그 한 방향이다."
  - ref: liang-statistical-learning-theory
    loc: "3.11 VC dimension, Lemma 6 의 증명, pp. 79–81"
    checked: original
    note: "이 부등식을 따로 적지 않고 사우어의 보조정리를 표의 열을 눌러 바꾸는 방법으로 증명한다. 바꾼 표의 행들이 부분집합에 대하여 닫혀 있게 되는 것을 쓰므로 (2)의 모임이 나온다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
부분집합들의 모임이 집합을 부순다는 것은 [[shattering-and-growth-function|부서지는 집합과 성장함수]]의 (6)의 것이다. 멱집합 $\mathscr{P}(A)$는 [[power-set|멱집합]], 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

$A$가 유한집합이고 $\mathcal{F} \subseteq \mathscr{P}(A)$라 하자. $A$와 $\mathcal{F}$는 공집합이어도 된다. $C \subseteq A$에 대하여 $\mathcal{F}$가 $C$를 부순다는 것은 정확히 모든 $B \subseteq C$에 대하여 $F \cap C = B$인 $F \in \mathcal{F}$가 있을 때이다. $\mathcal{F}$가 부수는 $A$의 부분집합 전체의 집합을 $\operatorname{sh}(\mathcal{F})$로 쓴다.

1. (**파조르 부등식**, Pajor's inequality) $|\mathcal{F}| \le |\operatorname{sh}(\mathcal{F})|$이다.
2. (등호가 성립하는 경우) $F \in \mathcal{F}$이고 $B \subseteq F$이면 늘 $B \in \mathcal{F}$라고 하자. 그러면 $\operatorname{sh}(\mathcal{F}) = \mathcal{F}$이고, 따라서 (1)에서 등호가 성립한다.
3. (가설류의 꼴) $X$가 공집합이 아닌 집합이고 $\mathcal{H}$가 $X$ 위의 이진 가설류이며 $C$가 $X$의 유한 부분집합이면, $|\mathcal{H}|_C|$는 $\mathcal{H}$가 부수는 $C$의 부분집합의 개수 이하이다.
:::

:::english
That a family of subsets shatters a set is as in (6) of the entry on shattered sets and the growth function. The power set $\mathscr{P}(A)$ and the number of elements $|A|$ are as in the entries on them.

Let $A$ be a finite set and $\mathcal{F} \subseteq \mathscr{P}(A)$; both may be empty. For $C \subseteq A$, $\mathcal{F}$ shatters $C$ if and only if for every $B \subseteq C$ there is $F \in \mathcal{F}$ with $F \cap C = B$. Write $\operatorname{sh}(\mathcal{F})$ for the set of all subsets of $A$ shattered by $\mathcal{F}$.

1. (**Pajor's inequality**) $|\mathcal{F}| \le |\operatorname{sh}(\mathcal{F})|$.
2. (A case of equality) Suppose that $F \in \mathcal{F}$ and $B \subseteq F$ always imply $B \in \mathcal{F}$. Then $\operatorname{sh}(\mathcal{F}) = \mathcal{F}$, so equality holds in (1).
3. (Form for hypothesis classes) If $X$ is a nonempty set, $\mathcal{H}$ is a binary hypothesis class on $X$ and $C$ is a finite subset of $X$, then $|\mathcal{H}|_C|$ is at most the number of subsets of $C$ shattered by $\mathcal{H}$.
:::

## 직관

부분집합을 많이 모으면 그 모임은 복잡해질 수밖에 없습니다. 파조르 부등식은 이 말을 개수로 정확하게 적은 것입니다. 집합을 $100$개 모았다면 그 모임이 부수는 집합도 $100$개 이상입니다.

부서지는 집합은 모임의 원소일 필요가 없습니다. 그래서 두 개수를 견줄 까닭이 처음에는 잘 보이지 않습니다. 증명은 원소 $a$ 하나를 지워 보는 것입니다. $a$를 지우면 $a$가 있고 없음만 다르던 두 집합이 하나로 합쳐집니다. 합쳐지며 줄어든 개수만큼의 집합들을 따로 모아 두면, 그 모임이 부수는 집합에는 $a$를 더 넣어도 원래 모임이 부숩니다. 줄어든 몫은 $a$를 포함하는 부서지는 집합이 채웁니다.

부분집합에 대하여 닫힌 모임에서는 부서지는 집합이 바로 그 모임의 원소들입니다. 그래서 이 부등식은 더 좋게 고칠 수 없습니다.

## 증명

:::idea
원소 $a$를 하나 지워 얻는 모임 $\mathcal{F}_0$과, $a$를 넣은 것과 뺀 것이 모두 $\mathcal{F}$에 있던 집합의 모임 $\mathcal{F}_1$로 나누면 $|\mathcal{F}| = |\mathcal{F}_0| + |\mathcal{F}_1|$이다. $\mathcal{F}_0$이 부수는 집합은 $a$를 포함하지 않는 부서지는 집합이고, $\mathcal{F}_1$이 부수는 집합에 $a$를 더하면 $a$를 포함하는 부서지는 집합이다.
:::

:::hint
$A$의 원소의 개수에 관한 귀납법을 쓰십시오. $\mathcal{F}_0$과 $\mathcal{F}_1$은 모두 $A - \{a\}$의 부분집합들의 모임입니다.
:::

:::proof
[[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 $\mathscr{P}(A)$는 유한집합이므로 $\mathcal{F}$와 $\operatorname{sh}(\mathcal{F})$도 유한집합이다.

**(1)의 증명.** $n = |A|$에 관한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $n = 0$이면 $A = \emptyset$이고 $\mathcal{F}$는 $\emptyset$이거나 $\{\emptyset\}$이다. 앞의 경우 양쪽이 모두 $0$이다. 뒤의 경우 $\emptyset \cap \emptyset = \emptyset$이므로 $\mathcal{F}$는 $\emptyset$을 부수고 양쪽이 모두 $1$이다.

원소를 $n$개 갖는 집합에서 성립한다고 하고 $|A| = n + 1$이라 하자. $a \in A$를 하나 정하고 $A' = A - \{a\}$라 하면 $|A'| = n$이다. 다음 두 모임은 $\mathscr{P}(A')$의 부분집합이다.
$$
\begin{aligned}
\mathcal{F}_0 &= \{F - \{a\} : F \in \mathcal{F}\}, \\
\mathcal{F}_1 &= \{G \subseteq A' : G \in \mathcal{F},\ G \cup \{a\} \in \mathcal{F}\}
\end{aligned}
$$

**(가) 개수.** $F$를 $F - \{a\}$로 보내는 함수 $\mathcal{F} \to \mathcal{F}_0$은 전사이다. $G \in \mathcal{F}_0$으로 가는 $F$는 $G$나 $G \cup \{a\}$뿐이다. 따라서 $G$로 가는 $F$의 개수는 $G \in \mathcal{F}_1$이면 $2$이고 그렇지 않으면 $1$이다. $\mathcal{F}_1 \subseteq \mathcal{F}_0$이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)에 의해 $|\mathcal{F}| = |\mathcal{F}_0| + |\mathcal{F}_1|$이다.

**(나) $C \in \operatorname{sh}(\mathcal{F}_0)$이면 $C \in \operatorname{sh}(\mathcal{F})$이고 $a \notin C$이다.** $C \subseteq A'$이므로 $a \notin C$이다. $B \subseteq C$이면 $(F - \{a\}) \cap C = B$인 $F \in \mathcal{F}$가 있고, $a \notin C$이므로 $F \cap C = B$이다.

**(다) $C \in \operatorname{sh}(\mathcal{F}_1)$이면 $C \cup \{a\} \in \operatorname{sh}(\mathcal{F})$이다.** $B \subseteq C \cup \{a\}$라 하자. $B - \{a\} \subseteq C$이므로 $G \cap C = B - \{a\}$인 $G \in \mathcal{F}_1$이 있다. $a \notin G$이므로, $a \notin B$이면 $G \cap (C \cup \{a\}) = B$이고, $a \in B$이면 $(G \cup \{a\}) \cap (C \cup \{a\}) = (B - \{a\}) \cup \{a\} = B$이다. $G$와 $G \cup \{a\}$는 모두 $\mathcal{F}$의 원소이다.

(나)에 의해 $\operatorname{sh}(\mathcal{F}_0)$은 $a$를 포함하지 않는 $\operatorname{sh}(\mathcal{F})$의 원소로 이루어진다. $C$를 $C \cup \{a\}$로 보내는 함수는 $\mathscr{P}(A')$ 위에서 단사이므로, (다)에 의해 $a$를 포함하는 $\operatorname{sh}(\mathcal{F})$의 원소가 $|\operatorname{sh}(\mathcal{F}_1)|$개 이상 있다. 귀납 가정을 $\mathcal{F}_0$과 $\mathcal{F}_1$에 쓰면
$$
\begin{aligned}
|\operatorname{sh}(\mathcal{F})| &\ge |\operatorname{sh}(\mathcal{F}_0)| + |\operatorname{sh}(\mathcal{F}_1)| \\
&\ge |\mathcal{F}_0| + |\mathcal{F}_1| = |\mathcal{F}|
\end{aligned}
$$
이다.

**(2)의 증명.** $C \in \mathcal{F}$이고 $B \subseteq C$이면 가정에 의해 $B \in \mathcal{F}$이고 $B \cap C = B$이므로 $\mathcal{F}$는 $C$를 부순다. 거꾸로 $\mathcal{F}$가 $C$를 부수면 $B = C$에 대하여 $F \cap C = C$인 $F \in \mathcal{F}$가 있다. 이때 $C \subseteq F$이므로 가정에 의해 $C \in \mathcal{F}$이다.

**(3)의 증명.** $h \in \mathcal{H}$마다 $F_h = \{x \in C : h(x) = 1\}$이라 하고 $\mathcal{F} = \{F_h : h \in \mathcal{H}\} \subseteq \mathscr{P}(C)$라 하자. 함수의 개수와 멱집합의 원소의 개수의 (5)의 (i)에 의해 $C$ 위의 $0$-$1$ 함수와 $C$의 부분집합은 일대일로 짝이 맞고, 이 짝에서 $h|_C$의 짝이 $F_h$이므로 $|\mathcal{H}|_C| = |\mathcal{F}|$이다. $D \subseteq C$이면 같은 까닭으로 $h|_D$의 짝은 $F_h \cap D$이다. 따라서 $\mathcal{F}$가 $D$를 부수는 것은 $\mathcal{H}$가 $D$를 부수는 것과 같고, (1)에서 결론이 나온다.
:::

## 예시와 반례

:::example[세 집합의 모임]
$A = \{1, 2, 3\}$이고 $\mathcal{F} = \{\{1, 2\}, \{2, 3\}, \{1, 3\}\}$이라 합시다. 원소 하나로 된 세 집합은 모두 부서집니다. 예컨대 $\{1\}$은 $\{1, 2\}$와 $\{2, 3\}$으로 부서집니다. $\emptyset$도 부서집니다. 원소가 두 개인 집합과 만나는 부분이 $\emptyset$인 것은 없으므로 더 큰 집합은 부서지지 않습니다. 따라서 $|\mathcal{F}| = 3 \le 4 = |\operatorname{sh}(\mathcal{F})|$입니다. 부서지는 집합은 하나도 $\mathcal{F}$의 원소가 아닙니다.
:::

:::example[등호가 성립하는 모임]
$A = \{1, 2, 3\}$이고 $\mathcal{F} = \{\emptyset, \{1\}, \{2\}, \{3\}, \{1, 2\}\}$이면 $\mathcal{F}$는 (2)의 가정을 만족합니다. 부서지는 집합은 바로 이 다섯 개입니다.
:::

:::counterexample[닫혀 있지 않아도 등호가 성립할 수 있다]
(2)의 가정은 등호가 성립하기 위해 꼭 필요한 것은 아닙니다. $A = \{1\}$이고 $\mathcal{F} = \{\{1\}\}$이면 부서지는 집합은 $\emptyset$ 하나이므로 양쪽이 모두 $1$입니다. 그러나 $\emptyset \notin \mathcal{F}$이므로 (2)의 가정은 성립하지 않고, $\operatorname{sh}(\mathcal{F}) = \{\emptyset\} \ne \mathcal{F}$입니다.
:::

## 확인 질문

:::check[A = {1, 2}, 𝓕 = {{1}, {1, 2}} 에서 a = 2 로 두면 증명의 𝓕₀ 과 𝓕₁ 은 무엇인가?]
$\mathcal{F}_0 = \{\{1\}\}$이고 $\mathcal{F}_1 = \{\{1\}\}$입니다. 두 모임이 부수는 집합은 각각 $\emptyset$ 하나이고, $\mathcal{F}$가 부수는 집합은 $\emptyset$과 $\{2\}$입니다.
:::

:::check[|A| = 3 이고 |𝓕| = 5 이면 𝓕 는 원소가 두 개인 집합을 반드시 부수는가?]
그렇습니다. (1)에 의해 부서지는 집합이 $5$개 이상인데, $A$의 부분집합 가운데 원소가 $1$개 이하인 것은 $4$개뿐입니다. 따라서 원소가 두 개 이상인 부서지는 집합이 있고, 그 부분집합도 부서집니다.
:::
