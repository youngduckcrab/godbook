---
title: 곱항과 함축항
title_en: Product Terms and Implicants
aliases: [항(불 함수), 부분정육면체, 글자 수, 함축항, product term, implicant, subcube, number of literals]
kind: definition
field: computer-science
msc: ["06E30", "94C11"]
level: undergrad
summary: 변수마다 그대로 쓰는가, 부정하여 쓰는가, 쓰지 않는가를 1, 0, ∗ 로 적은 열을 곱항이라 한다. 곱항의 값이 1인 점은 부분정육면체를 이루고, 그 점에서 모두 1인 함수에 대하여 그 곱항을 함축항이라 한다.
requires: [adding-or-removing-an-element, disjoint-union-count, finite-set, function, injective-surjective-bijective, number-of-elements-is-unique, number-of-functions, set, set-operations, subset, subset-of-finite-set, boolean-algebra, laws-of-boolean-algebra, order-of-a-boolean-algebra, boolean-function]
proof: full
sources:
  - ref: udovenko-denseqmc
    loc: "2절 Definitions and notation, 정의 1, 정의 2, 예 1, PDF 4쪽; 3절, 관찰 1, 예 2, PDF 4쪽; 3ⁿ개, PDF 6쪽; 다수결 함수, PDF 1쪽"
    checked: original
    note: "출처도 곱을 0, 1, ∗ 의 열로 적는다. 정의 2가 함축항이고 관찰 1이 (3)과 (6)의 합치기이다. 출처는 모든 곱항을 minterm 이라 부르고, 열에 있는 ∗ 의 수를 weight 라 한다. 출처의 예 1은 확인 질문의 항처럼 길이가 5인 열 1∗0∗∗ 을 곱으로 읽는 것이고, 곱항이 많아야 3ⁿ개라는 것((4))은 계산량을 말하는 곳에 나온다. 예시 '다수결의 함축항 모두 찾기'의 함수는 1절의 다수결 함수와 같다. 이 사이트의 최소항은 변수가 모두 나오는 곱항만을 말한다. 곱항과 점의 집합 Q(s)를 나누어 적은 것과 (1), (2)의 증명은 이 사이트가 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $n$변수 불 함수와 그 집합 $\mathrm{BF}_n$, 변수 $x_1, \dots, x_n$, 점은 [[boolean-function|불 함수의 불 대수]]의 것이다. 곧 점은 $0$과 $1$로 된 길이 $n$인 열이고, 변수 $x_i$는 점의 $i$번째 값을 읽는 함수이다. 열 $a$의 $i$번째 값을 $a_i$로 쓰고, 열은 $011$처럼 값을 이어 적는다.

**곱항.** ${*}$는 $0$도 $1$도 아닌 기호이다. $0$, $1$, ${*}$로 된 길이 $n$인 열 $s$, 곧 $\{0, 1, {*}\}^n$의 원소를 $n$변수 **곱항**(product term) 또는 줄여서 **항**이라 한다. $s_i \ne {*}$인 자리 $i$의 개수를 $s$의 **글자 수**(number of literals)라 하고 $\ell(s)$로 쓴다. $s_i = {*}$인 자리의 개수는 $\operatorname{st}(s)$로 쓴다. 그러면 $\ell(s) + \operatorname{st}(s) = n$이다. $c \in \{0, 1, {*}\}$일 때 $s$의 $i$번째 값만 $c$로 바꾼 항을 $s[i := c]$로 쓴다.

**점의 집합과 함수.** 항 $s$에 대하여
$$
\begin{aligned}
Q(s) = \{&a \in \{0, 1\}^n : \\
&s_i \ne {*} \text{인 모든 } i \text{에서} \\
&a_i = s_i\}
\end{aligned}
$$
를 $s$의 **부분정육면체**(subcube)라 한다. $Q(s)$의 점에서 값이 $1$이고 나머지 점에서 값이 $0$인 불 함수를 $p_s$로 쓴다([[boolean-function|불 함수의 불 대수]]의 (3)의 (i)).

**함축항.** $f \in \mathrm{BF}_n$일 때 항 $s$가 $f$의 **함축항**(implicant)인 것은 정확히 $Q(s) \subseteq f^{-1}(\{1\})$일 때이다. 곧 $Q(s)$의 모든 점에서 $f$의 값이 $1$이라는 뜻이다. 이것은 $\mathrm{BF}_n$의 순서로 $p_s \le f$인 것과 같다.

다음이 성립한다. $s$, $t$는 $n$변수 항이다.

1. (점의 개수) $\lvert Q(s) \rvert = 2^{\operatorname{st}(s)}$이다($2^0 = 1$). 또한 $Q(s)$는 공집합이 아니다.
2. (포함) $Q(s) \subseteq Q(t)$인 것은 정확히 $t_i \ne {*}$인 모든 $i$에서 $s_i = t_i$일 때이다. 이때 $\ell(t) \le \ell(s)$이고, 등호가 성립하면 $s = t$이다. 특히 $Q(s) = Q(t)$이면 $s = t$이다.
3. (합치기) $s_i = {*}$이면 $Q(s)$는 $Q(s[i := 0])$과 $Q(s[i := 1])$의 합집합이고, 이 둘은 공통 원소가 없다.
4. ($n$변수 항의 개수) $n$변수 항은 모두 $3^n$개이다.
5. (점과 항) $\ell(s) = n$인 것은 정확히 $s \in \{0, 1\}^n$일 때이고, 이때 $Q(s) = \{s\}$이다.
6. (식으로 읽기) $s_i = 1$인 자리의 $x_i$와 $s_i = 0$인 자리의 $x_i'$을 모두 $\wedge$로 묶은 것이 $p_s$이다. $\ell(s) = 0$이면 묶을 것이 없고 $p_s = 1$이다. $s_i = {*}$이면 $p_s = p_{s[i := 0]} \vee p_{s[i := 1]}$이다.
:::

:::english
Let $n$ be a natural number. Boolean functions of $n$ variables, the set $\mathrm{BF}_n$, the variables $x_1, \dots, x_n$ and points are as defined earlier: a point is a sequence of length $n$ of $0$s and $1$s, and the variable $x_i$ is the function that reads the $i$-th value of a point. We write $a_i$ for the $i$-th value of a sequence $a$, and write sequences by juxtaposing their values, as in $011$.

**Product terms.** Let ${*}$ be a symbol different from $0$ and $1$. A sequence $s$ of length $n$ of the symbols $0$, $1$, ${*}$, that is, an element of $\{0, 1, {*}\}^n$, is called a **product term**, or simply a **term**, in $n$ variables. The number of positions $i$ with $s_i \ne {*}$ is the **number of literals** of $s$, written $\ell(s)$. The number of positions with $s_i = {*}$ is written $\operatorname{st}(s)$. Thus $\ell(s) + \operatorname{st}(s) = n$. For $c \in \{0, 1, {*}\}$ we write $s[i := c]$ for the term obtained from $s$ by changing only its $i$-th value to $c$.

**Sets of points and functions.** For a term $s$, the set
$$
\begin{aligned}
Q(s) = \{&a \in \{0, 1\}^n : \\
&a_i = s_i \text{ for all } i \\
&\text{with } s_i \ne {*}\}
\end{aligned}
$$
is called the **subcube** of $s$. We write $p_s$ for the Boolean function whose value is $1$ at the points of $Q(s)$ and $0$ at all other points.

**Implicants.** For $f \in \mathrm{BF}_n$, a term $s$ is an **implicant** of $f$ exactly when $Q(s) \subseteq f^{-1}(\{1\})$, that is, when $f$ has the value $1$ at every point of $Q(s)$. This is the same as $p_s \le f$ in the order of $\mathrm{BF}_n$.

The following hold for terms $s$, $t$ in $n$ variables.

1. (Number of points) $\lvert Q(s) \rvert = 2^{\operatorname{st}(s)}$, where $2^0 = 1$. Moreover $Q(s)$ is not empty.
2. (Inclusion) $Q(s) \subseteq Q(t)$ exactly when $s_i = t_i$ for all $i$ with $t_i \ne {*}$. In this case $\ell(t) \le \ell(s)$, and if equality holds then $s = t$. In particular, $Q(s) = Q(t)$ implies $s = t$.
3. (Combining) If $s_i = {*}$, then $Q(s)$ is the union of $Q(s[i := 0])$ and $Q(s[i := 1])$, and these two have no common element.
4. (Number of terms in $n$ variables) There are $3^n$ terms in $n$ variables.
5. (Points and terms) $\ell(s) = n$ exactly when $s \in \{0, 1\}^n$, and then $Q(s) = \{s\}$.
6. (Reading a term as a formula) $p_s$ is obtained by joining with $\wedge$ all $x_i$ with $s_i = 1$ and all $x_i'$ with $s_i = 0$. If $\ell(s) = 0$ there is nothing to join, and $p_s = 1$. If $s_i = {*}$, then $p_s = p_{s[i := 0]} \vee p_{s[i := 1]}$.
:::

## 직관

변수가 셋인 식 $x_1 \wedge x_3'$을 생각합니다. 이 식은 $x_1$을 그대로 쓰고, $x_2$는 쓰지 않고, $x_3$은 부정하여 씁니다. 차례로 $1$, ${*}$, $0$이라 적으면 곱항 $1{*}0$이 됩니다. 식의 값이 $1$인 점은 $x_1 = 1$이고 $x_3 = 0$인 $100$과 $110$입니다. 두 점은 $1{*}0$의 ${*}$ 자리에 $0$과 $1$을 넣은 것입니다.

${*}$는 "이 자리는 무엇이든 좋다"는 표시입니다. 그래서 ${*}$가 많을수록 식은 짧아지고, 값이 $1$인 점은 많아집니다. (1)과 (2)가 이것을 정확히 적은 것입니다.

(3)은 이 단원의 모든 계산을 떠받치는 사실입니다. $x_1 \wedge x_2 \wedge x_3'$과 $x_1 \wedge x_2' \wedge x_3'$은 $x_2$에서만 다르므로, 둘을 $\vee$로 묶으면 $x_2$가 무엇이든 상관없어져 $x_1 \wedge x_3'$이 됩니다. 이것은 [[laws-of-boolean-algebra|불 대수의 법칙]]의 (9) 합치기입니다. 항으로 적으면 $110$과 $100$에서 서로 다른 한 자리를 ${*}$로 바꾸어 $1{*}0$을 얻는 일입니다.

변수가 모두 나오는 항은 (5)에 의해 점 하나입니다. 점 $a$의 $p_a$는 $a$에서만 값이 $1$인 함수, 곧 [[minterm-and-maxterm|최소항]] $m_a$입니다. 최소항에서 출발해 (3)으로 합쳐 가는 것이 식을 줄이는 길입니다.

부분정육면체라는 이름은 그림에서 온 것으로 읽을 수 있습니다. $\{0, 1\}^3$의 여덟 점을 정육면체의 꼭짓점에 놓으면, $Q(s)$는 꼭짓점 하나, 모서리의 두 끝, 면의 네 꼭짓점, 또는 전체입니다. 한 자리만 다른 점끼리 이은 그래프는 [[hypercube-graph|초입방체 그래프]]입니다. 또 $0$, $1$, ${*}$의 열로 정육면체의 면을 적는 것은 [[polytope-face-examples|다포체의 면의 예]]에도 나옵니다.

:::figure{name="boolean-term-and-implicant" alt="여덟 점 000부터 111까지를 정육면체의 꼭짓점에 놓은 그림. 항 1∗0의 부분정육면체인 두 점 100과 110이 큰 주황 점이고, 둘을 잇는 모서리가 굵다."}
$n = 3$일 때 항 $s$의 세 자리를 막대로 고릅니다. 막대의 $2$는 ${*}$입니다. 큰 주황 점이 $Q(s)$의 점이고, 한 자리만 다른 두 점이 모두 $Q(s)$에 들면 그 사이의 모서리도 굵게 그렸습니다. 한 자리를 ${*}$로 바꿀 때마다 글자가 하나 줄고 점은 두 배가 됩니다.
:::

## 증명

:::idea
$Q(s)$의 점은 ${*}$ 자리에 $0$과 $1$을 마음대로 넣어 얻습니다. 포함 관계를 반박할 때는 $s$의 조건을 지키면서 $t$의 조건 하나를 어기는 점을 만듭니다.
:::

:::hint
(2)에서 $t_i \ne {*}$인데 $s_i \ne t_i$인 자리 $i$가 있다고 하세요. $s_i$가 ${*}$일 때와 아닐 때로 나누어, $i$번째 값이 $t_i$가 아닌 $Q(s)$의 점을 만들 수 있습니까?
:::

:::hint
(6)은 점마다 값을 비교하면 됩니다. $\{0, 1\}$에서 여러 값을 $\wedge$로 묶은 것이 $1$인 것은 정확히 그 값이 모두 $1$일 때입니다.
:::

:::proof
$p_s \le f$가 함축항의 조건과 같다는 것부터 보인다. [[boolean-function|불 함수의 불 대수]]의 (3)의 (iii)에 의해 $p_s \le f$인 것은 정확히 $p_s^{-1}(\{1\}) \subseteq f^{-1}(\{1\})$일 때이고, $p_s^{-1}(\{1\}) = Q(s)$이다. 또 $\{1, \dots, n\}$은 $s_i \ne {*}$인 자리의 집합과 $s_i = {*}$인 자리의 집합의 합집합이고 두 집합은 공통 원소가 없으므로 $\ell(s) + \operatorname{st}(s) = n$이다([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)).

**(1)** $W = \{i : 1 \le i \le n,\ s_i = {*}\}$라 하자. $\lvert W \rvert = \operatorname{st}(s)$이다. $a \in Q(s)$에 $a$의 $W$로의 [[adding-or-removing-an-element|제한]] $a|_W$를 대응시키는 함수 $Q(s) \to \{0, 1\}^W$를 본다. $a, b \in Q(s)$이고 $a|_W = b|_W$이면, $i \in W$에서 $a_i = b_i$이고 $i \notin W$에서 $a_i = s_i = b_i$이므로 $a = b$이다. $g \in \{0, 1\}^W$이면 $i \in W$에서 $a_i = g(i)$, $i \notin W$에서 $a_i = s_i$인 열 $a$는 $Q(s)$에 속하고 $a|_W = g$이다. 따라서 이 함수는 [[injective-surjective-bijective|전단사]]이고, [[number-of-functions|함수의 개수]]의 (3)에 의해 $\lvert Q(s) \rvert = 2^{\lvert W \rvert} = 2^{\operatorname{st}(s)}$이다. 또 ${*}$ 자리에 모두 $0$을 넣은 점이 $Q(s)$에 속하므로 $Q(s) \ne \emptyset$이다.

**(2)** $t_i \ne {*}$인 모든 $i$에서 $s_i = t_i$라 하자. $a \in Q(s)$이고 $t_i \ne {*}$이면 $s_i = t_i \ne {*}$이므로 $a_i = s_i = t_i$이다. 따라서 $a \in Q(t)$이다.

거꾸로 $t_i \ne {*}$이고 $s_i \ne t_i$인 $i$가 있다고 하자. 열 $a$를 다음과 같이 정한다. $s_j \ne {*}$인 $j$에서는 $a_j = s_j$로 둔다. $s_i = {*}$이면 $a_i$는 $0$과 $1$ 가운데 $t_i$가 아닌 것으로 둔다. 남은 자리에서는 $a_j = 0$으로 둔다. 그러면 $a \in Q(s)$이다. $s_i \ne {*}$이면 $a_i = s_i \ne t_i$이고, $s_i = {*}$이면 정한 방법에 의해 $a_i \ne t_i$이다. 따라서 $a \notin Q(t)$이고 $Q(s) \nsubseteq Q(t)$이다.

이제 $Q(s) \subseteq Q(t)$라 하고 $S = \{i : s_i \ne {*}\}$, $T = \{i : t_i \ne {*}\}$라 하자. 방금 보인 것에 의해 $i \in T$이면 $s_i = t_i \ne {*}$이므로 $T \subseteq S$이고, [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $\ell(t) = \lvert T \rvert \le \lvert S \rvert = \ell(s)$이다. 등호가 성립하면 같은 항목의 2에 의해 $T = S$이다. 이때 $i \in T$에서는 $s_i = t_i$이고, $i \notin T$에서는 $s_i = {*} = t_i$이므로 $s = t$이다.

$Q(s) = Q(t)$이면 $\ell(t) \le \ell(s)$이고 $\ell(s) \le \ell(t)$이므로 $\ell(s) = \ell(t)$이고, 따라서 $s = t$이다.

**(3)** $s_i = {*}$라 하자. $s[i := 0]$과 $s[i := 1]$의 조건은 $s$의 조건에 각각 $a_i = 0$과 $a_i = 1$을 더한 것이다. $a_i$는 $0$과 $1$ 가운데 정확히 하나이므로, $Q(s)$의 점은 두 집합 가운데 정확히 하나에 속한다. 두 집합의 점은 모두 $Q(s)$에 속한다.

**(4)** $\{0, 1, {*}\}$은 원소가 $3$개이므로 [[number-of-functions|함수의 개수]]의 (3)에 의해 길이 $n$인 열은 $3^n$개이다.

**(5)** $\ell(s) = n$인 것은 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 모든 $i$에서 $s_i \ne {*}$인 것과 같다. 이것은 $s \in \{0, 1\}^n$이라는 말이다. 이때 $a \in Q(s)$인 것은 모든 $i$에서 $a_i = s_i$인 것, 곧 $a = s$인 것과 같다.

**(6)** $I = \{i : s_i \ne {*}\}$라 하고, $i \in I$마다 $s_i = 1$이면 $y_i = x_i$, $s_i = 0$이면 $y_i = x_i'$이라 하자. [[boolean-function|불 함수의 불 대수]]의 (4)에 의해 점 $a$에서 $y_i(a) = 1$인 것은 정확히 $a_i = s_i$일 때이다. $y_i$를 모두 $\wedge$로 묶은 함수를 $\bigwedge_{i \in I} y_i$로 쓴다([[order-of-a-boolean-algebra|불 대수의 순서]]의 (5)의 (v)). 불 함수의 불 대수의 (1)의 (ii)에 의해 이 함수의 $a$에서의 값이 $1$인 것은 정확히 모든 $i \in I$에서 $y_i(a) = 1$일 때, 곧 $a \in Q(s)$일 때이다. 따라서 $\bigwedge_{i \in I} y_i = p_s$이다. $I = \emptyset$이면 같은 (1)의 (ii)에 의해 이것은 $1$이다.

$s_i = {*}$이면 (3)에 의해 점 $a$에서 $p_s(a) = 1$인 것은 정확히 $p_{s[i := 0]}(a) = 1$이거나 $p_{s[i := 1]}(a) = 1$일 때이다. $\mathrm{BF}_n$의 $\vee$는 점마다 계산하므로 $p_s = p_{s[i := 0]} \vee p_{s[i := 1]}$이다.
:::

## 예시와 반례

:::example[변수가 넷인 항 읽기]
$n = 4$이고 $s = {*}0{*}0$이라 합시다. 글자는 둘째와 넷째 자리에 있으므로 $\ell(s) = 2$, $\operatorname{st}(s) = 2$이고, 식으로 읽으면 $p_s = x_2' \wedge x_4'$입니다. ${*}$ 자리인 첫째와 셋째에 $0$과 $1$을 넣는 방법은 네 가지이므로
$$
Q(s) = \{0000, 0010, 1000, 1010\}
$$
입니다. $2^{\operatorname{st}(s)} = 2^2 = 4$와 맞습니다.

$t = {*}0{*}{*}$이면 $t$의 글자는 둘째 자리의 $0$뿐이고 $s$의 둘째 값도 $0$이므로, (2)에 의해 $Q(s) \subseteq Q(t)$입니다. 글자 하나를 지워 점이 $4$개에서 $8$개로 늘었습니다.
:::

:::example[다수결의 함축항 모두 찾기]
$f \in \mathrm{BF}_3$을 세 값 가운데 $1$이 둘 이상이면 $1$, 아니면 $0$인 함수라 합시다. $f^{-1}(\{1\}) = \{011, 101, 110, 111\}$입니다.

- ${*}$가 없는 함축항은 (5)에 의해 이 네 점 자신입니다.
- ${*}$가 하나인 함축항은 (3)에 의해 한 자리만 다른 두 점을 합친 것입니다. $011$과 $111$에서 ${*}11$, $101$과 $111$에서 $1{*}1$, $110$과 $111$에서 $11{*}$을 얻습니다. $011$, $101$, $110$은 서로 두 자리가 달라 합칠 수 없습니다.
- ${*}$가 둘이면 점이 네 개이므로 $Q(s) = f^{-1}(\{1\})$이어야 합니다. 그런데 글자가 하나뿐인 항의 점은 어느 한 자리의 값이 모두 같고, 네 점은 어느 자리에서도 값이 모두 같지 않습니다. 그러니 없습니다. ${*}$가 셋이면 점이 여덟 개라 안 됩니다.

함축항은 모두 일곱 개입니다.
:::

:::counterexample[합집합이 부분정육면체가 아닌 경우]
$n = 2$에서 $Q(0{*}) = \{00, 01\}$과 $Q({*}0) = \{00, 10\}$의 합집합은 $\{00, 01, 10\}$입니다. 원소가 세 개이므로 (1)에 의해 어떤 항의 부분정육면체도 아닙니다. 두 항을 하나로 합치려면 ${*}$의 자리가 같고 나머지 가운데 정확히 한 자리만 달라야 한다는 것이 (3)의 꼴입니다. 글자 하나가 다르다는 것만 보고 합치면 안 됩니다.
:::

## 확인 질문

:::check[항 $1{*}{*}0{*}$의 글자 수는 얼마이고, 이 항의 부분정육면체에는 점이 몇 개 있는가?]
글자는 첫째와 넷째 자리에 있으므로 $2$이고, ${*}$가 셋이므로 점은 (1)에 의해 $2^3 = 8$개입니다. 식으로 읽으면 $x_1 \wedge x_4'$입니다.
:::

:::check[두 항 $s$, $t$의 부분정육면체에 공통 원소가 없는 것은 언제인가?]
$s_i$와 $t_i$가 둘 다 ${*}$가 아니면서 서로 다른 자리 $i$가 있을 때입니다. 그런 자리가 있으면 한 점의 $i$번째 값이 $s_i$이면서 $t_i$일 수 없습니다. 그런 자리가 없으면, 자리마다 $s_i$와 $t_i$ 가운데 ${*}$가 아닌 값을 쓰고 둘 다 ${*}$인 자리에는 $0$을 넣은 점이 두 집합에 모두 속합니다. 이를테면 $1{*}0$과 ${*}10$에는 공통 원소 $110$이 있고, $1{*}0$과 $0{*}{*}$에는 없습니다.
:::
