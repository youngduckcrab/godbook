---
title: 부서지는 집합과 성장함수
title_en: Shattered Sets and the Growth Function
aliases: [부서지는 집합, 성장함수, 이진 가설류, shattered set, shattering, growth function, shattering coefficient, binary hypothesis class]
kind: definition
field: combinatorics
msc: ["05D05", "68Q32"]
level: undergrad
summary: 값이 0 과 1 인 함수들의 모임 𝓗 를 유한집합 C 로 제한했을 때 C 위의 모든 0-1 함수가 나타나면 𝓗 가 C 를 부순다고 한다. 점 n 개 위에 나타나는 0-1 열의 개수 가운데 가장 큰 것을 n 에서의 성장함수의 값으로 정하고, 2ⁿ 과 같아지는 조건과 기본 부등식을 증명한다.
requires: [finite-set, number-of-elements-is-unique, number-of-functions, adding-or-removing-an-element, subset-of-finite-set, well-ordering-principle, image-of-finite-set, double-counting]
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.10 Shattering coefficient, Definition 10 과 그 뒤의 설명, pp. 75–76"
    checked: original
    note: "Definition 10 은 유한한 값을 갖는 함수족 F 와 n 에 대하여 점 n 개 위에 나타나는 서로 다른 값의 열의 개수의 최댓값을 s(F, n) 으로 쓰고 shattering coefficient (growth function) 이라 한다. 점들은 z₁, …, zₙ 으로 늘어놓은 것이고 서로 다르다고 적지 않으며, 이 항목도 같은 점이 되풀이되는 열을 허락한다. 그 최댓값이 2ⁿ 이면 최댓값을 내는 점들을 F 가 shatter 한다고 적는다((3)). 한 문턱값으로 정해지는 함수들에서 값이 n + 1 이라는 예가 있고(p. 75), '문턱값으로 정해지는 함수' 예는 그것과 같은 함수들을 다룬다. 가설류와 0-1 손실을 씌운 함수족의 s 가 같다는 것을 짝짓기로 증명한다((7)의 (ii))."
  - ref: shashua-introduction-to-machine-learning
    loc: "8.1 The VC Dimension, Definition 2, Definition 3 과 그 뒤의 표, pp. 81–82; 8.2, Definition 5, p. 86; 9.1, Lemma 1 의 증명, pp. 90–91"
    checked: original
    note: "Definition 3 은 점 m 개로 된 표본 S 위에 열이 2^m 개 모두 나타나면 S 가 shattered 라 하고, Definition 5 는 크기 m 인 S 에 관한 최댓값을 growth function 이라 한다. Definition 2 뒤에서 열의 집합과 S 의 부분집합들의 모임이 같은 것이라고 설명한다((6)). Definition 3 뒤의 표에는 원소가 둘인 집합 가운데 부서지는 것과 부서지지 않는 것이 함께 있다(반례 '크기가 같아도 부서지는 것과 부서지지 않는 것이 있다'). Lemma 1 의 증명은 정해진 개념과의 차이로 바꾸어도 표본 위에 나타나는 부분집합의 개수가 같다는 것을 보이며, (7)의 (i)과 같은 내용이다."
  - ref: mathlib4-shattering-and-rkhs
    loc: "Finset.Shatters, Shatters.mono_left, Shatters.mono_right, shatters_empty, Shatter.lean:40–63"
    checked: original
    note: "유한집합들의 모임 𝒜 가 s 를 shatter 한다는 것을 s 의 모든 부분집합 t 에 s ∩ u = t 인 u ∈ 𝒜 가 있는 것으로 정한다((6)). mono_right 가 (4)의 (i), mono_left 가 (4)의 (iii)이고 shatters_empty 가 (4)의 (ii)의 첫째 문장이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
유한집합과 "원소를 $n$개 갖는다", $\{1, \dots, n\}$은 [[finite-set|유한집합]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. $A$에서 $B$로의 함수 전체의 집합 $B^A$, 길이 $n$인 열, $S \subseteq A$에서 값이 $1$이고 나머지에서 $0$인 함수 $c_S$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이다. 제한 $h|_C$는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 것이다.

$X$가 공집합이 아닌 집합이라 하자. $\{0, 1\}^X$의 부분집합, 곧 $X$에서 $\{0, 1\}$로의 함수들의 집합을 $X$ 위의 **이진 가설류**(binary hypothesis class)라 한다. 아래에서 $\mathcal{H}$는 $X$ 위의 이진 가설류이고 공집합이어도 된다.

**제한과 부서지는 집합.** $C \subseteq X$일 때
$$
\mathcal{H}|_C = \{h|_C : h \in \mathcal{H}\} \subseteq \{0, 1\}^C
$$
로 쓴다. $C$가 $X$의 유한 부분집합일 때, $\mathcal{H}$가 $C$를 **부순다**(shatter)는 것은 정확히 $\mathcal{H}|_C = \{0, 1\}^C$일 때이다. 곧 모든 함수 $y : C \to \{0, 1\}$에 대하여, 모든 $x \in C$에서 $h(x) = y(x)$인 $h \in \mathcal{H}$가 있을 때이다. 이때 $C$는 $\mathcal{H}$에 의해 **부서진다**고 한다.

**성장함수.** $n$이 $0$ 이상인 정수이고 $x_1, \dots, x_n$이 $X$의 원소의 열이라 하자. 같은 원소가 되풀이되어도 된다.
$$
\begin{aligned}
&\mathcal{H}[x_1, \dots, x_n] \\
&\quad = \{(h(x_1), \dots, h(x_n)) : h \in \mathcal{H}\}
\end{aligned}
$$
로 쓰고, 그 원소를 $\mathcal{H}$가 이 열 위에 남기는 **무늬**(pattern)라 한다. 무늬는 $\{0, 1\}$의 원소의 길이 $n$인 열이다. 이런 열 전체에 걸친 최댓값
$$
\begin{aligned}
&\operatorname{growth}_{\mathcal{H}}(n) \\
&\quad = \max_{x_1, \dots, x_n \in X} |\mathcal{H}[x_1, \dots, x_n]|
\end{aligned}
$$
을 $\mathcal{H}$의 $n$에서의 **성장함수**(growth function)의 값이라 한다. 이 최댓값이 있다는 것은 아래에서 증명한다.

다음이 성립한다. $n$, $m$은 $0$ 이상인 정수이다.

1. (열과 집합) $C = \{x_1, \dots, x_n\}$이 열 $x_1, \dots, x_n$에 나오는 원소의 집합이면 $|\mathcal{H}[x_1, \dots, x_n]| = |\mathcal{H}|_C|$이다. $C \subseteq D$이고 $D$가 $X$의 유한 부분집합이면 $|\mathcal{H}|_C| \le |\mathcal{H}|_D|$이다. 따라서 $\operatorname{growth}_{\mathcal{H}}(n) \le \operatorname{growth}_{\mathcal{H}}(n + 1)$이고, $X$가 원소를 $n$개 갖는 부분집합을 가지면 $\operatorname{growth}_{\mathcal{H}}(n)$은 원소를 $n$개 갖는 $C \subseteq X$ 전체에 걸친 $|\mathcal{H}|_C|$의 최댓값이다.
2. (위와 아래의 한계) $\mathcal{H} \ne \emptyset$이면 $1 \le \operatorname{growth}_{\mathcal{H}}(n) \le 2^n$이고 $\operatorname{growth}_{\mathcal{H}}(0) = 1$이다. 여기에 더해 $\mathcal{H}$가 유한집합이면 $\operatorname{growth}_{\mathcal{H}}(n) \le |\mathcal{H}|$이다. $\mathcal{H} = \emptyset$이면 $\operatorname{growth}_{\mathcal{H}}(n) = 0$이다.
3. ($2^n$이 되는 조건) $C$가 $X$의 유한 부분집합이면 $\mathcal{H}$가 $C$를 부수는 것은 정확히 $|\mathcal{H}|_C| = 2^{|C|}$일 때이다. $\operatorname{growth}_{\mathcal{H}}(n) = 2^n$인 것은 정확히 $\mathcal{H}$가 원소를 $n$개 갖는 $X$의 어떤 부분집합을 부술 때이다.
4. (부분집합과 포함)
   - (i) $\mathcal{H}$가 $D$를 부수고 $C \subseteq D$이면 $\mathcal{H}$는 $C$도 부순다.
   - (ii) $\mathcal{H}$가 $\emptyset$을 부수는 것은 정확히 $\mathcal{H} \ne \emptyset$일 때이다. $x \in X$일 때 $\mathcal{H}$가 $\{x\}$를 부수는 것은 정확히 $g(x) = 0$이고 $h(x) = 1$인 $g, h \in \mathcal{H}$가 있을 때이다.
   - (iii) $\mathcal{G} \subseteq \mathcal{H}$이면, $\mathcal{G}$가 부수는 집합은 $\mathcal{H}$도 부수고 $\operatorname{growth}_{\mathcal{G}}(n) \le \operatorname{growth}_{\mathcal{H}}(n)$이다.
5. (나누어 세기) $\operatorname{growth}_{\mathcal{H}}(n + m) \le \operatorname{growth}_{\mathcal{H}}(n) \operatorname{growth}_{\mathcal{H}}(m)$이다.
6. (집합족으로 읽기) $\mathcal{F}$가 $X$의 부분집합들의 집합이고 $\mathcal{H} = \{c_F : F \in \mathcal{F}\}$라 하자. $C$가 $X$의 유한 부분집합이면 $|\mathcal{H}|_C| = |\{F \cap C : F \in \mathcal{F}\}|$이고, $\mathcal{H}$가 $C$를 부수는 것은 정확히 모든 $B \subseteq C$에 대하여 $F \cap C = B$인 $F \in \mathcal{F}$가 있을 때이다. 이때 $\mathcal{F}$가 $C$를 부순다고도 한다.
7. (표시와 견주기)
   - (i) $g : X \to \{0, 1\}$이 함수이고 $\mathcal{H}' = \{|h - g| : h \in \mathcal{H}\}$라 하자. $|h - g|$는 $x$에서의 값이 $|h(x) - g(x)|$인 함수이다. $\mathcal{H}$와 $\mathcal{H}'$은 같은 집합들을 부수고 성장함수가 같다.
   - (ii) $h \in \mathcal{H}$마다 $h(x) \ne y$이면 값이 $1$이고 $h(x) = y$이면 값이 $0$인 함수 $\ell_h : X \times \{0, 1\} \to \{0, 1\}$을 생각하고 $\mathcal{L} = \{\ell_h : h \in \mathcal{H}\}$라 하자. 그러면 $\operatorname{growth}_{\mathcal{L}}(n) = \operatorname{growth}_{\mathcal{H}}(n)$이다. 더 자세히, $x_1, \dots, x_n \in X$이고 $y_1, \dots, y_n \in \{0, 1\}$이면 $|\mathcal{L}[(x_1, y_1), \dots, (x_n, y_n)]| = |\mathcal{H}[x_1, \dots, x_n]|$이다.

**값이 $1$과 $-1$인 함수.** $\mathcal{B} \subseteq \{1, -1\}^X$이면 $b \in \mathcal{B}$를 $x$에서의 값이 $(1 + b(x))/2$인 함수로 바꾸어 얻는 이진 가설류를 $\mathcal{B}^{01}$로 쓴다. $\mathcal{B}$가 부수는 집합과 $\mathcal{B}$의 성장함수는 $\mathcal{B}^{01}$의 것을 뜻한다. 따라서 $\mathcal{B}$가 유한집합 $C \subseteq X$를 부수는 것은 정확히 모든 $y : C \to \{1, -1\}$에 대하여 $C$에서 $y$와 같은 $b \in \mathcal{B}$가 있을 때이고, $\operatorname{growth}_{\mathcal{B}}(n)$은 길이 $n$인 열 $(b(x_1), \dots, b(x_n))$의 개수의 최댓값이다.
:::

:::english
Finite sets, "has $n$ elements" and $\{1, \dots, n\}$ are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on its uniqueness. The set $B^A$ of all functions from $A$ to $B$, sequences of length $n$, and the function $c_S$ with value $1$ on $S \subseteq A$ and $0$ elsewhere are as in the entry on the number of functions. The restriction $h|_C$ is as in the entry on adding or removing an element.

Let $X$ be a nonempty set. A subset of $\{0, 1\}^X$, that is, a set of functions from $X$ to $\{0, 1\}$, is called a **binary hypothesis class** on $X$. Below, $\mathcal{H}$ is a binary hypothesis class on $X$; it may be empty.

**Restriction and shattered sets.** For $C \subseteq X$ write
$$
\mathcal{H}|_C = \{h|_C : h \in \mathcal{H}\} \subseteq \{0, 1\}^C.
$$
If $C$ is a finite subset of $X$, then $\mathcal{H}$ **shatters** $C$ if and only if $\mathcal{H}|_C = \{0, 1\}^C$, that is, if and only if for every function $y : C \to \{0, 1\}$ there is $h \in \mathcal{H}$ with $h(x) = y(x)$ for all $x \in C$. We then say that $C$ **is shattered** by $\mathcal{H}$.

**Growth function.** Let $n \ge 0$ be an integer and let $x_1, \dots, x_n$ be a sequence of elements of $X$; repetitions are allowed. Write
$$
\begin{aligned}
&\mathcal{H}[x_1, \dots, x_n] \\
&\quad = \{(h(x_1), \dots, h(x_n)) : h \in \mathcal{H}\}
\end{aligned}
$$
and call its elements the **patterns** that $\mathcal{H}$ leaves on this sequence. A pattern is a sequence of length $n$ of elements of $\{0, 1\}$. The maximum over all such sequences,
$$
\begin{aligned}
&\operatorname{growth}_{\mathcal{H}}(n) \\
&\quad = \max_{x_1, \dots, x_n \in X} |\mathcal{H}[x_1, \dots, x_n]|,
\end{aligned}
$$
is called the value at $n$ of the **growth function** of $\mathcal{H}$. That this maximum exists is proved below.

The following hold. Here $n$ and $m$ are integers with $n, m \ge 0$.

1. (Sequences and sets) If $C = \{x_1, \dots, x_n\}$ is the set of elements occurring in $x_1, \dots, x_n$, then $|\mathcal{H}[x_1, \dots, x_n]| = |\mathcal{H}|_C|$. If $C \subseteq D$ and $D$ is a finite subset of $X$, then $|\mathcal{H}|_C| \le |\mathcal{H}|_D|$. Hence $\operatorname{growth}_{\mathcal{H}}(n) \le \operatorname{growth}_{\mathcal{H}}(n + 1)$, and if $X$ has a subset with $n$ elements, then $\operatorname{growth}_{\mathcal{H}}(n)$ is the maximum of $|\mathcal{H}|_C|$ over all $C \subseteq X$ with $n$ elements.
2. (Upper and lower bounds) If $\mathcal{H} \ne \emptyset$, then $1 \le \operatorname{growth}_{\mathcal{H}}(n) \le 2^n$ and $\operatorname{growth}_{\mathcal{H}}(0) = 1$. If in addition $\mathcal{H}$ is finite, then $\operatorname{growth}_{\mathcal{H}}(n) \le |\mathcal{H}|$. If $\mathcal{H} = \emptyset$, then $\operatorname{growth}_{\mathcal{H}}(n) = 0$.
3. (When the value is $2^n$) If $C$ is a finite subset of $X$, then $\mathcal{H}$ shatters $C$ if and only if $|\mathcal{H}|_C| = 2^{|C|}$. We have $\operatorname{growth}_{\mathcal{H}}(n) = 2^n$ if and only if $\mathcal{H}$ shatters some subset of $X$ with $n$ elements.
4. (Subsets and inclusion)
   - (i) If $\mathcal{H}$ shatters $D$ and $C \subseteq D$, then $\mathcal{H}$ shatters $C$.
   - (ii) $\mathcal{H}$ shatters $\emptyset$ if and only if $\mathcal{H} \ne \emptyset$. For $x \in X$, $\mathcal{H}$ shatters $\{x\}$ if and only if there are $g, h \in \mathcal{H}$ with $g(x) = 0$ and $h(x) = 1$.
   - (iii) If $\mathcal{G} \subseteq \mathcal{H}$, then every set shattered by $\mathcal{G}$ is shattered by $\mathcal{H}$, and $\operatorname{growth}_{\mathcal{G}}(n) \le \operatorname{growth}_{\mathcal{H}}(n)$.
5. (Counting in two parts) $\operatorname{growth}_{\mathcal{H}}(n + m) \le \operatorname{growth}_{\mathcal{H}}(n) \operatorname{growth}_{\mathcal{H}}(m)$.
6. (Reading it as a family of sets) Let $\mathcal{F}$ be a set of subsets of $X$ and $\mathcal{H} = \{c_F : F \in \mathcal{F}\}$. If $C$ is a finite subset of $X$, then $|\mathcal{H}|_C| = |\{F \cap C : F \in \mathcal{F}\}|$, and $\mathcal{H}$ shatters $C$ if and only if for every $B \subseteq C$ there is $F \in \mathcal{F}$ with $F \cap C = B$. In this case we also say that $\mathcal{F}$ shatters $C$.
7. (Comparison with labels)
   - (i) Let $g : X \to \{0, 1\}$ be a function and $\mathcal{H}' = \{|h - g| : h \in \mathcal{H}\}$, where $|h - g|$ is the function with value $|h(x) - g(x)|$ at $x$. Then $\mathcal{H}$ and $\mathcal{H}'$ shatter the same sets and have the same growth function.
   - (ii) For each $h \in \mathcal{H}$ consider the function $\ell_h : X \times \{0, 1\} \to \{0, 1\}$ with value $1$ if $h(x) \ne y$ and $0$ if $h(x) = y$, and let $\mathcal{L} = \{\ell_h : h \in \mathcal{H}\}$. Then $\operatorname{growth}_{\mathcal{L}}(n) = \operatorname{growth}_{\mathcal{H}}(n)$. More precisely, if $x_1, \dots, x_n \in X$ and $y_1, \dots, y_n \in \{0, 1\}$, then $|\mathcal{L}[(x_1, y_1), \dots, (x_n, y_n)]| = |\mathcal{H}[x_1, \dots, x_n]|$.

**Functions with values $1$ and $-1$.** If $\mathcal{B} \subseteq \{1, -1\}^X$, write $\mathcal{B}^{01}$ for the binary hypothesis class obtained by replacing each $b \in \mathcal{B}$ by the function with value $(1 + b(x))/2$ at $x$. The sets shattered by $\mathcal{B}$ and the growth function of $\mathcal{B}$ mean those of $\mathcal{B}^{01}$. Hence $\mathcal{B}$ shatters a finite set $C \subseteq X$ if and only if for every $y : C \to \{1, -1\}$ there is $b \in \mathcal{B}$ that equals $y$ on $C$, and $\operatorname{growth}_{\mathcal{B}}(n)$ is the maximum number of sequences $(b(x_1), \dots, b(x_n))$ of length $n$.
:::

## 직관

함수의 모임 $\mathcal{H}$가 무한집합이어도, 점을 몇 개만 정해 놓고 그 점들 위에서만 바라보면 볼 수 있는 모습은 유한합니다. 점이 $n$개이면 $0$과 $1$의 열은 $2^n$개뿐이기 때문입니다. 성장함수는 점 $n$개를 가장 유리하게 골랐을 때 실제로 몇 가지 모습이 나타나는지를 셉니다.

시험지의 문제 $n$개에 참과 거짓을 답하는 학생들을 떠올려 보십시오. 학생이 아무리 많아도 답안지의 종류는 $2^n$가지를 넘지 않습니다. 문제를 골랐을 때 가능한 답안지가 모두 나온다면, 그 문제들 위에서는 학생들의 답 사이에 아무 제약도 드러나지 않습니다. 이것이 부서진다는 말의 뜻입니다. 나오지 않는 답안지가 하나라도 있으면 그 문제들은 부서지지 않습니다.

부서지는 집합의 부분집합은 늘 부서집니다. 큰 집합 위에서 모든 모습이 나타나면 그 일부 위에서도 모든 모습이 나타납니다. 그래서 부서지는 집합의 크기가 어디까지 커지는지가 $\mathcal{H}$의 크기를 재는 수가 됩니다. 이 수는 [[vc-dimension|VC 차원]]에서 정의합니다.

## 증명

:::idea
열 위의 무늬는 그 열에 나오는 점의 집합으로 제한한 함수와 짝이 맞는다. 그래서 모든 진술은 제한한 함수의 개수를 세는 일이 된다. 표시와 견주는 것은 자리마다 $0$과 $1$을 그대로 두거나 서로 바꾸는 일이어서 개수가 바뀌지 않는다.
:::

:::hint
(3)의 둘째 문장에서는, 열에 같은 점이 두 번 나오면 그 두 자리의 값이 늘 같으므로 $2^n$개의 열이 모두 나타날 수 없다는 것을 쓰십시오.
:::

:::proof
**최댓값이 있다는 것.** $\mathcal{H}[x_1, \dots, x_n]$은 $\{0, 1\}$의 원소의 길이 $n$인 열의 집합이므로, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)과 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이고 원소의 개수는 $2^n$ 이하이다. $X \ne \emptyset$이므로 $X$의 원소의 길이 $n$인 열이 있다($n = 0$이면 빈 열이다). 따라서 $|\mathcal{H}[x_1, \dots, x_n]|$ 꼴의 수 전체는 공집합이 아니고 $2^n$으로 위로 유계인 정수의 집합이므로 [[well-ordering-principle|정렬 원리]]의 4에 의해 최대 원소를 갖는다.

**(1)의 증명.** $h, h' \in \mathcal{H}$에 대하여 $(h(x_1), \dots, h(x_n)) = (h'(x_1), \dots, h'(x_n))$인 것은 모든 $x \in C$에서 $h(x) = h'(x)$라는 것, 곧 $h|_C = h'|_C$라는 것과 같다. 따라서 $h|_C$를 $(h(x_1), \dots, h(x_n))$으로 보내는 함수 $\mathcal{H}|_C \to \mathcal{H}[x_1, \dots, x_n]$이 정해지고 이것은 전단사이므로 두 집합의 원소의 개수는 같다.

$C \subseteq D$이면 $h|_D$를 $h|_C$로 보내는 함수 $\mathcal{H}|_D \to \mathcal{H}|_C$가 정해지고($h|_D = h'|_D$이면 $h|_C = h'|_C$이다) 이것은 전사이므로 [[image-of-finite-set|유한집합의 상]]의 4에 의해 $|\mathcal{H}|_C| \le |\mathcal{H}|_D|$이다.

길이 $n$인 열에 아무 원소나 하나 덧붙이면 나오는 원소의 집합이 커지거나 그대로이므로 $\operatorname{growth}_{\mathcal{H}}(n) \le \operatorname{growth}_{\mathcal{H}}(n + 1)$이다. 이제 $X$가 원소를 $n$개 갖는 부분집합 $E$를 가진다고 하자. 길이 $n$인 열에 나오는 원소의 집합 $C$는 유한집합의 상의 1에 의해 원소가 $n$개 이하이다. $E - C$의 원소를 하나씩 더해 가면 $C$를 포함하고 원소를 $n$개 갖는 $D \subseteq X$를 얻는다($|C| < n$이면 $E \subseteq C$일 수 없으므로 더할 원소가 늘 남아 있다). 그러면 $|\mathcal{H}[x_1, \dots, x_n]| = |\mathcal{H}|_C| \le |\mathcal{H}|_D|$이다. 거꾸로 원소를 $n$개 갖는 $D$의 원소를 늘어놓은 열의 무늬의 개수는 $|\mathcal{H}|_D|$이다. 따라서 두 최댓값은 같다.

**(2)의 증명.** $\mathcal{H} \ne \emptyset$이면 어떤 열 위에도 무늬가 하나 이상 있고, $2^n$ 이하라는 것은 위에서 보였다. $n = 0$이면 무늬는 빈 열 하나뿐이다. $\mathcal{H}$가 유한집합이면 $h$를 $(h(x_1), \dots, h(x_n))$으로 보내는 함수의 상이 $\mathcal{H}[x_1, \dots, x_n]$이므로 유한집합의 상의 1에 의해 그 개수는 $|\mathcal{H}|$ 이하이다. $\mathcal{H} = \emptyset$이면 무늬가 없다.

**(3)의 증명.** 함수의 개수와 멱집합의 원소의 개수의 (3)에 의해 $|\{0, 1\}^C| = 2^{|C|}$이다. $\mathcal{H}|_C \subseteq \{0, 1\}^C$이므로 유한집합의 부분집합의 2에 의해 둘이 같은 것은 원소의 개수가 같은 것과 같다.

원소를 $n$개 갖는 $C$가 부서지면, $C$의 원소를 늘어놓은 열의 무늬가 (1)에 의해 $2^n$개이므로 (2)에 의해 $\operatorname{growth}_{\mathcal{H}}(n) = 2^n$이다. 거꾸로 $|\mathcal{H}[x_1, \dots, x_n]| = 2^n$인 열이 있다고 하자. 나오는 원소의 집합을 $C$라 하면 (1)에 의해 $2^n = |\mathcal{H}|_C| \le 2^{|C|}$이므로 $n \le |C|$이고, $|C| \le n$이므로 $|C| = n$이다. 따라서 $|\mathcal{H}|_C| = 2^{|C|}$이고 $\mathcal{H}$는 $C$를 부순다.

**(4)의 증명.** (i) $y : C \to \{0, 1\}$이 함수이면, $C$에서 $y$와 같고 $D - C$에서 $0$인 함수를 $D$ 위에서 취하는 $h \in \mathcal{H}$가 있다. 이 $h$는 $C$에서 $y$와 같다. (ii) $\{0, 1\}^{\emptyset}$은 빈 함수 하나로 이루어지고, $\mathcal{H}|_{\emptyset}$은 $\mathcal{H} \ne \emptyset$일 때 그 집합이고 $\mathcal{H} = \emptyset$일 때 공집합이다. $\{x\}$에서 $\{0, 1\}$로의 함수는 $x$에서의 값이 $0$인 것과 $1$인 것 둘뿐이므로 둘째 문장이 나온다. (iii) $\mathcal{G}|_C \subseteq \mathcal{H}|_C \subseteq \{0, 1\}^C$이므로 $\mathcal{G}|_C = \{0, 1\}^C$이면 $\mathcal{H}|_C = \{0, 1\}^C$이다. 모든 열 위에서 $\mathcal{G}$의 무늬는 $\mathcal{H}$의 무늬이므로 부등식이 나온다.

**(5)의 증명.** $x_1, \dots, x_{n+m}$이 $|\mathcal{H}[x_1, \dots, x_{n+m}]| = \operatorname{growth}_{\mathcal{H}}(n + m)$인 열이라 하자. 길이 $n + m$인 무늬를 처음 $n$개의 항과 나머지 $m$개의 항으로 나누면 $\mathcal{H}[x_1, \dots, x_{n+m}]$에서 $\mathcal{H}[x_1, \dots, x_n] \times \mathcal{H}[x_{n+1}, \dots, x_{n+m}]$으로의 단사가 된다. [[double-counting|두 가지로 세기]]의 (4)에 의해 곱집합의 원소의 개수는 두 개수의 곱이고, 그것은 $\operatorname{growth}_{\mathcal{H}}(n) \operatorname{growth}_{\mathcal{H}}(m)$ 이하이다.

**(6)의 증명.** $F \in \mathcal{F}$이면 $c_F|_C$는 $F \cap C$에서 $1$, $C - F$에서 $0$인 $C$ 위의 함수이다. 함수의 개수와 멱집합의 원소의 개수의 (5)의 (i)에 의해 $B \subseteq C$와 $C$ 위의 $0$-$1$ 함수는 일대일로 짝이 맞고, 이 짝에서 $F \cap C$의 짝이 $c_F|_C$이다. 따라서 $\{F \cap C : F \in \mathcal{F}\}$와 $\mathcal{H}|_C$는 원소의 개수가 같고, 한쪽이 전체이면 다른 쪽도 전체이다.

**(7)의 증명.** (i) $t, u \in \{0, 1\}$이면 $|t - u| \in \{0, 1\}$이고 $\bigl||t - u| - u\bigr| = t$이다($u = 0$이면 분명하고, $u = 1$이면 $|t - 1| = 1 - t$이므로 $|(1 - t) - 1| = t$이다). 따라서 $C$가 유한집합일 때 $f$를 $x$에서의 값이 $|f(x) - g(x)|$인 함수로 보내는 것은 $\{0, 1\}^C$에서 자신으로의 함수이고 두 번 하면 항등함수이므로 전단사이며, $\mathcal{H}|_C$를 $\mathcal{H}'|_C$로 보낸다. 그러므로 $|\mathcal{H}|_C| = |\mathcal{H}'|_C|$이고 (1)과 (3)에서 결론이 나온다.

(ii) $\ell_h(x_i, y_i) = |h(x_i) - y_i|$이다. 길이 $n$인 열 $(t_1, \dots, t_n)$을 $(|t_1 - y_1|, \dots, |t_n - y_n|)$으로 보내는 함수는 (i)에서와 같이 두 번 하면 항등함수이므로 전단사이고, $\mathcal{H}[x_1, \dots, x_n]$을 $\mathcal{L}[(x_1, y_1), \dots, (x_n, y_n)]$으로 보낸다. 따라서 두 개수는 같다. $X \times \{0, 1\}$의 원소의 열은 $x_i$와 $y_i$를 정해 얻는 것이 전부이므로 최댓값도 같다.

**값이 $1$과 $-1$인 함수.** $t$를 $(1 + t)/2$로 보내는 것은 $\{1, -1\}$에서 $\{0, 1\}$로의 전단사이다. 이것을 자리마다 쓰면 마지막 문단의 두 문장이 나온다.
:::

## 예시와 반례

:::example[문턱값으로 정해지는 함수]
$X = \mathbb{R}$이고, 실수 $a$마다 $x \ge a$이면 $1$, $x < a$이면 $0$인 함수를 모두 모은 것이 $\mathcal{H}$라 합시다. $x_1 < x_2 < \dots < x_n$ 위의 무늬는 $0$이 몇 개 나온 뒤 $1$이 이어지는 꼴이고, $0$의 개수는 $0$부터 $n$까지 모두 가능합니다. 따라서 $\operatorname{growth}_{\mathcal{H}}(n) = n + 1$입니다. 원소가 하나인 집합은 모두 부서지지만, $x_1 < x_2$ 위에서는 무늬 $(1, 0)$이 나오지 않으므로 원소가 두 개인 집합은 하나도 부서지지 않습니다.
:::

:::example[점이 모자랄 때]
$X = \{1\}$이고 $\mathcal{H} = \{0, 1\}^X$이면 $\operatorname{growth}_{\mathcal{H}}(2) = 2$입니다. 길이 $2$인 열은 $(1, 1)$뿐이고 그 위의 무늬는 $(0, 0)$과 $(1, 1)$ 둘입니다. $2^2 = 4$가 되지 않는 것은 원소를 두 개 갖는 부분집합이 없기 때문입니다.
:::

:::counterexample[크기가 같아도 부서지는 것과 부서지지 않는 것이 있다]
$X = \{1, 2, 3\}$이고 $\mathcal{H}$가 $h(3) = 0$인 함수 네 개의 집합이라 합시다. $\mathcal{H}$는 $\{1, 2\}$를 부숩니다. 그러나 $3$에서의 값이 늘 $0$이므로 $\{1, 3\}$은 부수지 않습니다. 이때도 $\operatorname{growth}_{\mathcal{H}}(2) = 4$입니다. 성장함수의 값이 $2^n$이라는 것은 크기가 $n$인 집합 가운데 하나가 부서진다는 말이지 모두 부서진다는 말이 아닙니다.
:::

## 확인 질문

:::check[X = {1, 2, 3} 이고 𝓗 가 값 1 을 꼭 한 점에서만 갖는 함수 세 개의 집합일 때, 부서지는 집합을 모두 찾으시오.]
$\emptyset$과 $\{1\}$, $\{2\}$, $\{3\}$입니다. 점 하나 위에서는 $0$과 $1$이 모두 나옵니다. 점 두 개 위에서는 $(1, 0)$, $(0, 1)$, $(0, 0)$만 나오고 $(1, 1)$이 나오지 않습니다.
:::

:::check[위의 𝓗 에서 성장함수의 값을 모든 n 에 대하여 구하시오.]
$n = 0, 1, 2$에서 $1, 2, 3$이고, $n \ge 3$이면 $3$입니다. $|\mathcal{H}| = 3$이므로 (2)에 의해 $3$을 넘지 않고, (1)에 의해 줄어들지 않습니다.
:::
