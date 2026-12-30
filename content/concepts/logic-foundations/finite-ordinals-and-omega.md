---
title: 유한 서수와 ω
title_en: "Finite Ordinals and ω"
aliases: [유한 서수, ω, 오메가, finite ordinal, omega, 첫 극한 서수]
kind: definition
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "원소가 n 개인 정렬의 순서형을 유한 서수 n 으로, 자연수 전체의 순서형을 ω 로 정하고, 앞에 선 서수가 유한 개인 서수가 유한 서수뿐이며 ω 가 가장 작은 극한 서수임을 증명하고, 정렬할 수 있는 무한집합에는 자연수 전체가 단사로 들어간다는 것을 선택 공리 없이 보인다."
requires: [order-type-in-a-hartogs-set, successor-limit-and-supremum-of-ordinals, finite-set, nested-hartogs-sets, comparison-of-well-ordered-sets, number-of-elements-is-unique, well-ordered-set, mathematical-induction, adding-or-removing-an-element, order-preserving-map]
sources:
  - ref: stacks-project-sets
    loc: "Ordinals 절(태그 05N1), sets.tex:103–104"
    checked: original
    note: "출처는 첫 극한 서수가 ω 이고 그것이 첫 무한 서수이기도 하다고 적는다. (3)의 (ii)에 해당한다."
  - ref: open-logic-project-text
    loc: "Infinity 절, 무한 공리와 defnomega, content/set-theory/z/infinity-again.tex:40–61; Finite, Enumerable, Nonenumerable 절, generalinfinitycharacter 와 그 뒤의 정의, content/set-theory/cardinals/classing.tex:39–68"
    checked: original
    note: "출처의 ω 는 무한 공리가 주는 집합 안에서 ∅ 과 s(x) = x ∪ {x} 로 닫힌 가장 작은 집합이고, 그 원소를 자연수라 부른다(54–61). 이 항목은 이미 있는 ℕ 의 순서형을 ω 로 정한다. 출처는 집합이 무한하다는 것의 여러 말이 같다는 것을 정렬 정리를 받아들인 위에서 증명하고(39–52), 정렬 정리가 없으면 유한하지도 데데킨트 무한하지도 않은 집합이 있을 수 있다고 적는다(classing.tex:63–68). (4)의 (ii)는 그런 집합의 서수가 어떤 모양인지를 말한 것이다."
  - ref: mathlib4-set-theory
    loc: "omega0, type_nat_lt, SetTheory/Ordinal/Basic.lean:771, 779; natCast_lt_of_isSuccLimit, lt_omega0, SetTheory/Ordinal/Arithmetic.lean:139, 983"
    checked: original
    note: "출처도 ω 를 ℕ 의 순서형으로 정한다. (3)의 (i)은 lt_omega0, (3)의 (ii)의 첫 문장은 natCast_lt_of_isSuccLimit 과 같은 내용이다."
  - ref: open-logic-project-text
    loc: "Using Ordinal Addition 절, ordinfinitycharacter, content/set-theory/ord-arithmetic/using-addition.tex:68–114; The General Idea of an Ordinal 절, content/set-theory/ordinals/idea.tex:19–39"
    checked: original
    note: "앞의 보조정리는 서수가 자연수가 아니라는 것, ω 이상이라는 것, 데데킨트 무한이라는 것 등 다섯 조건이 같다는 것이다. (3)의 (ii)와 견줄 수 있다. 뒤의 것은 자연수에서 0 을 맨 뒤로 보낸 순서이고, 반례 '순서를 바꾼 자연수의 집합'과 같은 발상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$X$를 집합이라 하자. $X$의 서수, $\operatorname{ot}_X$, $H(X)_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]]의 것이고, $\alpha + 1$, 다음 서수, 극한 서수는 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 것이다. $\{1, \dots, n\}$, 유한집합, "원소를 $n$개 갖는다"는 [[finite-set|유한집합과 원소의 개수]]의 것이다.

**유한 서수.** $n$이 $0$ 이상인 정수이고 $|\{1, \dots, n\}| \le |X|$이면
$$
n_X = \operatorname{ot}_X(\{1, \dots, n\}, \le)
$$
로 쓴다. $X$가 무한집합이면 이것은 모든 $n \ge 0$에서 정해지고, $X$가 원소를 $N$개 가지면 정확히 $0 \le n \le N$일 때 정해진다. $n_X$ 꼴인 $X$의 서수를 $X$의 **유한 서수**(finite ordinal)라 한다. $0_X = 0$이고, 혼동이 없으면 $n_X$를 정수와 같은 글자 $n$으로 쓴다.

**ω.** $|\mathbb{N}| \le |X|$이면 $\omega = \operatorname{ot}_X(\mathbb{N}, \le)$로 쓴다. $X$를 밝혀야 할 때는 $\omega_X$로 쓴다.

다음이 성립한다.

1. (앞부분이 유한한 서수) $\alpha \in H(X)$일 때 $H(X)_{\prec \alpha}$가 유한집합인 것은 정확히 $\alpha$가 유한 서수일 때이다. $\alpha = n_X$이면 $H(X)_{\prec \alpha}$는 원소를 $n$개 갖고, 따라서 $\alpha = n_X$인 $n$은 하나뿐이다. $W$가 $|W| \le |X|$인 정렬집합이면, $W$가 원소를 $n$개 갖는 것은 정확히 $\operatorname{ot}_X(W) = n_X$일 때이다.
2. (순서와 다음 서수) $n_X$와 $m_X$가 정해져 있으면 $n_X \prec m_X$인 것은 정확히 $n < m$일 때이다. $n_X$가 정해져 있을 때, $n_X$가 $H(X)$의 최대 원소가 아닌 것은 정확히 $(n+1)_X$가 정해질 때이고, 그때 $n_X + 1 = (n + 1)_X$이다.
3. (ω) $|\mathbb{N}| \le |X|$라 하자.
   - (i) $H(X)_{\prec \omega}$는 $X$의 유한 서수 전체 $\{n_X : n \in \mathbb{Z},\ n \ge 0\}$이고, $n$에 $n_X$를 대응시키는 함수는 $(\{n \in \mathbb{Z} : n \ge 0\}, \le)$에서 $H(X)_{\prec \omega}$로의 순서동형사상이다.
   - (ii) $\omega$는 $X$의 극한 서수 가운데 가장 작다. $\alpha \in H(X)$이면 $\omega \preceq \alpha$인 것은 정확히 $H(X)_{\prec \alpha}$가 무한집합일 때이다.
   - (iii) $\omega$는 $X$의 유한 서수 전체의 상한이다.
   - (iv) $E$가 $\mathbb{N}$의 무한 부분집합이면 $\operatorname{ot}_X(E, \le) = \omega$이다.
4. (무한 정렬집합과 $\mathbb{N}$)
   - (i) $W$가 무한집합이고 정렬할 수 있으면 $|\mathbb{N}| \le |W|$이다.
   - (ii) $X$가 무한집합인데 $|\mathbb{N}| \le |X|$가 아니면, $X$의 서수는 모두 유한 서수이고 $n$에 $n_X$를 대응시키는 함수는 $(\{n \in \mathbb{Z} : n \ge 0\}, \le)$에서 $H(X)$로의 순서동형사상이며, $X$를 정렬할 수 없다. 그런 $X$가 있다고도 없다고도 이 항목은 말하지 않는다.
5. (집합을 키우기) $|X| \le |Y|$이고 $j_{X,Y}$가 [[nested-hartogs-sets|집합을 키울 때의 서수]]의 함수이면, $n_X$가 정해질 때 $j_{X,Y}(n_X) = n_Y$이고, $|\mathbb{N}| \le |X|$이면 $j_{X,Y}(\omega_X) = \omega_Y$이다.
:::

:::english
Let $X$ be a set. The ordinals of $X$, $\operatorname{ot}_X$ and $H(X)_{\prec \alpha}$ are as in the entry on order types and ordinals; $\alpha + 1$, successor ordinals and limit ordinals are as in the entry on successors, limits and suprema. $\{1, \dots, n\}$, finite sets and "has $n$ elements" are as in the entry on finite sets.

**Finite ordinals.** If $n \ge 0$ is an integer and $|\{1, \dots, n\}| \le |X|$, write
$$
n_X = \operatorname{ot}_X(\{1, \dots, n\}, \le).
$$
If $X$ is infinite this is defined for every $n \ge 0$, and if $X$ has $N$ elements it is defined exactly when $0 \le n \le N$. An ordinal of $X$ of the form $n_X$ is a *finite ordinal* of $X$. We have $0_X = 0$, and $n_X$ is written with the same letter $n$ as the integer when no confusion arises.

**ω.** If $|\mathbb{N}| \le |X|$, write $\omega = \operatorname{ot}_X(\mathbb{N}, \le)$, or $\omega_X$ when $X$ has to be shown.

The following hold.

1. (Ordinals with finitely many predecessors) For $\alpha \in H(X)$, the set $H(X)_{\prec \alpha}$ is finite exactly when $\alpha$ is a finite ordinal. If $\alpha = n_X$, then $H(X)_{\prec \alpha}$ has $n$ elements, so there is only one $n$ with $\alpha = n_X$. For a well-ordered set $W$ with $|W| \le |X|$, $W$ has $n$ elements exactly when $\operatorname{ot}_X(W) = n_X$.
2. (Order and successors) If $n_X$ and $m_X$ are defined, then $n_X \prec m_X$ exactly when $n < m$. If $n_X$ is defined, then $n_X$ is not the greatest element of $H(X)$ exactly when $(n+1)_X$ is defined, and in that case $n_X + 1 = (n + 1)_X$.
3. (ω) Let $|\mathbb{N}| \le |X|$.
   - (i) $H(X)_{\prec \omega}$ is the set $\{n_X : n \in \mathbb{Z},\ n \ge 0\}$ of all finite ordinals of $X$, and the map sending $n$ to $n_X$ is an order isomorphism from $(\{n \in \mathbb{Z} : n \ge 0\}, \le)$ onto $H(X)_{\prec \omega}$.
   - (ii) $\omega$ is the least limit ordinal of $X$. For $\alpha \in H(X)$, $\omega \preceq \alpha$ exactly when $H(X)_{\prec \alpha}$ is infinite.
   - (iii) $\omega$ is the supremum of the set of all finite ordinals of $X$.
   - (iv) If $E$ is an infinite subset of $\mathbb{N}$, then $\operatorname{ot}_X(E, \le) = \omega$.
4. (Infinite well-ordered sets and $\mathbb{N}$)
   - (i) If $W$ is infinite and well-orderable, then $|\mathbb{N}| \le |W|$.
   - (ii) If $X$ is infinite but $|\mathbb{N}| \le |X|$ fails, then all ordinals of $X$ are finite ordinals, the map sending $n$ to $n_X$ is an order isomorphism from $(\{n \in \mathbb{Z} : n \ge 0\}, \le)$ onto $H(X)$, and $X$ is not well-orderable. This entry does not say whether such an $X$ exists.
5. (Enlarging the set) If $|X| \le |Y|$ and $j_{X,Y}$ is the map of the entry on enlarging the set, then $j_{X,Y}(n_X) = n_Y$ whenever $n_X$ is defined, and $j_{X,Y}(\omega_X) = \omega_Y$ if $|\mathbb{N}| \le |X|$.
:::

## 직관

서수의 줄은 $0, 1, 2, 3, \dots$으로 시작합니다. 원소를 $n$개 갖는 정렬집합은 모두 같은 모양이므로 유한한 모양에는 개수가 곧 이름입니다. $n$이 $\{0, 1, \dots, n - 1\}$ 바로 뒤에 서 있듯이, 서수 $n_X$ 앞에는 서수가 꼭 $n$개 있습니다.

$X$에 자연수 전체가 들어가면 이 줄이 끝난 자리에 새 서수가 하나 서고, 그것이 $\omega$입니다. $\omega$ 앞에는 유한 서수가 모두 있고 바로 앞 서수는 없습니다. $\omega$는 $(\mathbb{N}, \le)$의 모양이고, 자연수 가운데 무한히 많은 것을 골라 크기순으로 세워도 모양은 늘 $\omega$입니다.

$X$가 무한집합이면 유한 서수는 모두 있습니다. 그런데 $\omega$가 있으려면 $\mathbb{N}$에서 $X$로의 단사가 있어야 하고, 이 항목은 무한집합이라는 것만으로 그런 단사가 있다고 말하지 않습니다. 원소를 하나씩 끝없이 고르는 일을 해 줄 함수가 주어지지 않았기 때문입니다. $X$를 정렬할 수 있으면 고르는 일을 정렬이 대신하므로 (4)의 (i)처럼 단사가 생깁니다.

## 증명

:::idea
원소의 개수가 같은 정렬집합은 순서동형이라는 것으로 (1)과 (2)를 보이고, $\mathbb{N}$의 진부분 시작 마디가 $\{1, \dots, n\}$ 꼴이라는 것으로 (3)을 보입니다. (4)는 정렬집합을 $\mathbb{N}$과 비교합니다.
:::

:::proof
아래에서 "순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]]의 번호, "키움 (n)"은 [[nested-hartogs-sets|집합을 키울 때의 서수]]의 번호, "상한 (n)"은 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 번호, "비교 (n)"은 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 번호, "개수 (n)"은 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 번호이다. $(\{1, \dots, n\}, \le)$와 $(\mathbb{N}, \le)$가 정렬집합이라는 것은 [[well-ordered-set|정렬집합]]의 (7)이다.

**$n_X$가 정해지는 범위.** $X$가 원소를 $N$개 가지면 개수 (3)에 의해 $|\{1, \dots, n\}| \le |X|$인 것은 정확히 $n \le N$일 때이다. $X$가 무한집합이라 하고, 모든 정수 $n \ge 0$에 대하여 $X$에 원소를 $n$개 갖는 부분집합이 있다는 것을 [[mathematical-induction|수학적 귀납법]]으로 보이자. $n = 0$이면 $\emptyset$이다. $A \subseteq X$가 원소를 $n$개 가지면 $X$가 유한집합이 아니므로 $A \ne X$이고, $x \in X - A$를 하나 잡으면 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $A \cup \{x\}$는 원소를 $n + 1$개 갖는다. 원소를 $n$개 갖는 $A \subseteq X$가 있으면 전단사 $\{1, \dots, n\} \to A$를 $X$로의 함수로 본 것이 단사이므로 $|\{1, \dots, n\}| \le |X|$이다. $0_X = \operatorname{ot}_X(\emptyset) = 0$이다.

**1의 증명.** $W$를 $|W| \le |X|$인 정렬집합이라 하자. $W$가 원소를 $n$개 가지면 $|\{1, \dots, n\}| \le |X|$이고, 키움 (5)에 의해 $W$는 $(\{1, \dots, n\}, \le)$와 순서동형이므로 순서형 (1)에 의해 $\operatorname{ot}_X(W) = n_X$이다. 거꾸로 $\operatorname{ot}_X(W) = n_X$이면 순서형 (1)에 의해 $W$와 $\{1, \dots, n\}$ 사이에 전단사가 있으므로 $W$는 원소를 $n$개 갖는다. $\alpha \in H(X)$이면 순서형 (3)에 의해 $W = H(X)_{\prec \alpha}$에 이것을 쓸 수 있고 $\operatorname{ot}_X(W) = \alpha$이므로, $H(X)_{\prec \alpha}$가 원소를 $n$개 갖는 것은 정확히 $\alpha = n_X$일 때이다. $n$이 하나뿐이라는 것은 개수 (1)이다.

**2의 증명.** $n < m$이면 $\{1, \dots, n\}$은 $\{1, \dots, m\}$의 원소 가운데 $n + 1$보다 작은 것 전체이므로 비교 (4)의 (v)에 의해 $\{1, \dots, m\}$보다 짧고, 순서형 (2)에 의해 $n_X \prec m_X$이다. $n = m$이면 $n_X = m_X$이고 $n > m$이면 $m_X \prec n_X$이므로, $n_X \prec m_X$이면 $n < m$이다.

$(n + 1)_X$가 정해지면 $n_X \prec (n + 1)_X$이므로 $n_X$는 최대 원소가 아니고, $\{1, \dots, n + 1\}$의 최대 원소 $n + 1$ 앞의 원소 전체가 $\{1, \dots, n\}$이므로 상한 (5)의 (i)에 의해 $(n + 1)_X = n_X + 1$이다. 거꾸로 $n_X$가 최대 원소가 아니면 $\alpha = n_X + 1$이 있고, 상한 (1)에 의해 $H(X)_{\prec \alpha} = H(X)_{\prec n_X} \cup \{n_X\}$는 (1)과 원소 하나를 더하거나 빼기의 (a)에 의해 원소를 $n + 1$개 갖는다. 순서형 (3)에 의해 $|H(X)_{\prec \alpha}| \le |X|$이므로 $(n + 1)_X$가 정해진다.

**3의 증명.** $n \ge 0$이면 $\{1, \dots, n\} \subseteq \mathbb{N}$이므로 $n_X$가 모두 정해진다.

(i) 순서형 (4)를 $W = \mathbb{N}$에 쓰면 $\beta \prec \omega$인 것은 정확히 어떤 $m \in \mathbb{N}$에 대하여 $\beta = \operatorname{ot}_X(\mathbb{N}_{< m})$일 때이고, $\mathbb{N}_{< m} = \{1, \dots, m - 1\}$이므로 이것은 $\beta = (m - 1)_X$라는 것이다. $m$이 자연수 전체를 움직이면 $m - 1$은 $0$ 이상인 정수 전체를 움직이므로 $H(X)_{\prec \omega} = \{n_X : n \ge 0\}$이다. $n$에 $n_X$를 대응시키는 함수는 (2)에 의해 엄격하게 순서를 지키고 $H(X)_{\prec \omega}$로의 전사이며 정수의 순서는 전순서이므로, [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (3)의 (ii)에 의해 순서동형사상이다.

(ii) $\mathbb{N}$은 공집합이 아니고 최대 원소를 갖지 않으므로 상한 (5)의 (ii)에 의해 $\omega$는 극한 서수이다. $\alpha \prec \omega$이면 (i)에 의해 $\alpha = n_X$이고, $n = 0$이면 $\alpha = 0$, $n \ge 1$이면 (2)에 의해 $\alpha = (n - 1)_X + 1$이므로 상한 (2)에 의해 $\alpha$는 극한 서수가 아니다. 따라서 $\omega$가 가장 작은 극한 서수이다. $\omega \preceq \alpha$인 것은 정확히 $\alpha \prec \omega$가 아닐 때이고, (i)에 의해 이것은 $\alpha$가 유한 서수가 아니라는 것이며, (1)에 의해 $H(X)_{\prec \alpha}$가 무한집합이라는 것과 같다.

(iii) $\omega$가 극한 서수이므로 상한 (3)의 (iv)에 의해 $\omega = \sup H(X)_{\prec \omega}$이고, (i)에 의해 $H(X)_{\prec \omega}$는 유한 서수 전체이다.

(iv) 순서형 (5)에 의해 $\operatorname{ot}_X(E) \preceq \operatorname{ot}_X(\mathbb{N}) = \omega$이다. $\operatorname{ot}_X(E) \prec \omega$이면 (i)과 (1)에 의해 $E$가 유한집합이 되므로 $\operatorname{ot}_X(E) = \omega$이다.

**4의 증명.** (i) $W$에 정렬 순서를 하나 준다. $W$가 $(\mathbb{N}, \le)$보다 짧으면 $W$에서 어떤 $\{1, \dots, m - 1\}$로의 전단사가 있어 $W$가 유한집합이 된다. 따라서 $W$는 $(\mathbb{N}, \le)$보다 짧지 않고, 비교 (5)에 의해 $(\mathbb{N}, \le)$에서 $W$로의 엄격하게 순서를 지키는 함수가 있다. $\mathbb{N}$의 순서가 전순서이므로 이 함수는 단사이고(순서를 지키는 함수와 순서동형의 (1)의 (iii)) $|\mathbb{N}| \le |W|$이다.

(ii) $\alpha \in H(X)$라 하자. $H(X)_{\prec \alpha}$는 정렬집합이므로, 무한집합이면 (i)에 의해 $|\mathbb{N}| \le |H(X)_{\prec \alpha}| \le |X|$가 되어 가정에 어긋난다. 따라서 $H(X)_{\prec \alpha}$는 유한집합이고 (1)에 의해 $\alpha$는 유한 서수이다. $X$가 무한집합이므로 $n_X$는 모든 $n \ge 0$에서 정해지고, $n$에 $n_X$를 대응시키는 함수는 $H(X)$로의 전사이며 (2)에 의해 엄격하게 순서를 지키므로 (3)의 (i)에서와 같이 순서동형사상이다. $X$를 정렬할 수 있으면 (i)에 의해 $|\mathbb{N}| \le |X|$가 되므로 $X$를 정렬할 수 없다.

**5의 증명.** 키움 (1)에서 $W = \{1, \dots, n\}$과 $W = \mathbb{N}$으로 둔 것이다.
:::

## 예시와 반례

:::example[원소가 다섯인 집합]
$X$가 원소를 $5$개 가지면 유한 서수 $0_X, 1_X, 2_X, 3_X, 4_X, 5_X$가 $H(X)$의 전부이고, $6_X$는 정해지지 않습니다. $5_X$가 $H(X)$의 최대 원소이므로 $5_X + 1$도 없습니다. (2)의 "$n_X$가 최대 원소가 아닌 것은 정확히 $(n + 1)_X$가 정해질 때"가 $n = 5$에서 양쪽 모두 거짓인 경우입니다.
:::

:::example[제곱수의 집합의 순서형]
$E = \{1, 4, 9, 16, \dots\}$을 제곱수 전체의 집합이라 하면 $E$는 $\mathbb{N}$의 무한 부분집합이므로 (3)의 (iv)에 의해 $\operatorname{ot}_{\mathbb{N}}(E, \le) = \omega$입니다. 실제로 $n$을 $n^2$으로 보내는 함수가 $(\mathbb{N}, \le)$에서 $(E, \le)$로의 순서동형사상입니다. $E$의 원소 사이의 간격이 커져도 모양은 달라지지 않습니다.
:::

:::counterexample[순서를 바꾼 자연수의 집합]
(3)의 (iv)는 보통의 순서 $\le$에 관한 것입니다. $\mathbb{N}$에 $1$만 맨 뒤로 보낸 순서를 주면 최대 원소 $1$이 있고, $1$ 앞의 원소 전체 $\{2, 3, 4, \dots\}$의 순서형은 (iv)에 의해 $\omega$입니다. [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 (5)의 (i)에 의해 이 정렬의 순서형은 $\omega + 1$이고 $\omega$가 아닙니다. 유한집합에서는 순서를 어떻게 주어도 순서형이 같지만, $\mathbb{N}$에서는 그렇지 않습니다.
:::

## 확인 질문

:::check[$|\mathbb{N}| \le |X|$일 때, $\omega$보다 큰 서수가 모두 극한 서수인가?]
아닙니다. $|\mathbb{N}| \le |X|$이면 $X$는 무한집합이므로 $\omega + 1$이 있고, 이것은 $\omega$보다 크지만 다음 서수입니다. (3)의 (ii)가 말하는 것은 $\omega$ 이상이라는 것과 앞에 선 서수가 무한히 많다는 것이 같다는 것입니다.
:::

:::check[원소가 무한히 많은 $W \subseteq \mathbb{N}$에 어떤 정렬 순서를 주어도 $\operatorname{ot}_{\mathbb{N}}(W)$가 $\omega$보다 작아지지는 않는가?]
작아지지 않습니다. $\alpha = \operatorname{ot}_{\mathbb{N}}(W)$이면 $H(\mathbb{N})_{\prec \alpha}$는 $W$와 순서동형이므로 무한집합이고, (3)의 (ii)에 의해 $\omega \preceq \alpha$입니다. $\omega$는 무한한 모양 가운데 가장 짧은 것입니다.
:::
