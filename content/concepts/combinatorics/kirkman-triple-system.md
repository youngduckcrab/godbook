---
title: 커크먼 삼중계
title_en: Kirkman Triple System
aliases: [Kirkman triple system, KTS, "KTS(v)", 평행류, parallel class, 분해 가능한 슈타이너 삼중계, resolvable Steiner triple system]
kind: theorem
field: combinatorics
msc: ["05B07"]
level: undergrad
summary: 슈타이너 삼중계의 블록 전체를, 저마다 모든 점을 한 번씩 덮는 묶음들로 나눌 수 있으면 커크먼 삼중계라 한다. 점의 개수를 6으로 나눈 나머지는 3이어야 한다. 점이 세 개일 때와 아홉 개일 때의 예를 준다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, partition, counting-by-fibres, double-counting, number-of-subsets-of-given-size, divisibility, division-theorem, congruence-modulo-n, block-design, steiner-triple-system]
proof: full
sources:
  - ref: dukes-lamken-kirkman-subdesigns
    loc: "1절 Introduction, p.1 (정의와 블록의 개수, 여학생 문제), p.2 (v 를 6으로 나눈 나머지가 3이라는 가정)"
    checked: original
    note: "정의가 같다. 출처는 블록이 평행류 (v − 1)/2 개로 나뉘고 하나의 크기가 v/3 이라고 적는다. 이 항목은 그 까닭을 세어 보인다. (3)의 판정은 다음의 구성에서 확인할 것을 줄이려고 따로 적었다. p.2 의 Figure 1 은 커크먼이 낸 KTS(15) 의 표이다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절 Introduction to finite projective planes and combinatorial designs, Example 1.2, p.7–8"
    checked: original
    note: "(4)의 점 아홉 개의 블록 열두 개가 여기에 같은 차례로 적혀 있고, 123, 456, 789 를 세 줄로 놓은 배열에서 얻는다고 적는다. 위수 3 인 아핀평면이다. 이 항목은 그 열두 블록을 셋씩 네 줄로 나눈 것이 평행류로의 분해라는 것까지 확인한다."
  - ref: afp-design-theory
    loc: "resolution_class_size2, Resolvable_Designs.thy:116; resolvable_design_num_res_classes, Resolvable_Designs.thy:135"
    checked: original
    note: "(1)을 블록의 크기가 k 인 설계에서 형식 증명한 것이다. 평행류 하나의 블록은 v/k 개이고, 평행류의 개수는 한 점을 담은 블록의 개수와 같다. 출처의 블록은 중복집합이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\operatorname{STS}(v)$는 위수 $v$인 [[steiner-triple-system|슈타이너 삼중계]]이고 $v \ge 3$이다. $\mathscr{P}_3(X)$는 원소가 $3$개인 $X$의 부분집합 전체의 집합이다([[number-of-subsets-of-given-size|원소가 k개인 부분집합의 개수]]). 집합의 분할은 [[partition|분할]]의 것이다.

**평행류.** $X$가 유한집합이고 $\mathcal{P} \subseteq \mathscr{P}_3(X)$라 하자. $\mathcal{P}$가 $X$의 분할일 때, 곧 $X$의 모든 점이 $\mathcal{P}$의 원소 정확히 하나에 들 때 $\mathcal{P}$를 $X$의 **평행류**(parallel class)라 한다. 유한 아핀평면에서 서로 평행한 직선을 모두 모은 것도 평행류라 부르지만, 여기서는 점이 평면을 이루지 않아도 이 말을 쓴다.

**커크먼 삼중계.** $(X, \mathcal{L})$이 $\operatorname{STS}(v)$라 하자. $\mathcal{L}$의 분할 $\mathcal{R}$로서 모든 원소가 $X$의 평행류인 것이 있을 때 $(X, \mathcal{L})$을 **위수 $v$인 커크먼 삼중계**(Kirkman triple system of order $v$)라 하고, 짧게 $\operatorname{KTS}(v)$라 한다. $\mathcal{R}$을 이 삼중계의 **평행류로의 분해**(resolution)라 한다.

다음이 성립한다.

1. (개수) $\mathcal{R}$이 $\operatorname{STS}(v)$의 평행류로의 분해이면 $3 \mid v$이고, 평행류 하나에는 블록이 $\frac{v}{3}$개 있으며, $|\mathcal{R}| = \frac{v - 1}{2}$이다.
2. (위수의 조건) $\operatorname{KTS}(v)$가 있으면 $v \equiv 3 \pmod 6$이다.
3. (판정) $v \ge 3$이고 $X$가 원소가 $v$개인 집합이며, $D$가 유한집합이고 $2\,|D| \le v - 1$이라 하자. $d \in D$마다 $X$의 평행류 $\mathcal{P}_d$가 정해져 있고, 서로 다른 $x, y \in X$마다 $x, y \in L$이고 $L \in \mathcal{P}_d$인 $d \in D$와 $L$이 적어도 하나 있다고 하자. $\mathcal{L}$을 모든 $\mathcal{P}_d$의 합집합이라 하면 $(X, \mathcal{L})$은 $\operatorname{KTS}(v)$이고, $\{\mathcal{P}_d : d \in D\}$는 평행류로의 분해이며, $d \ne d'$이면 $\mathcal{P}_d \cap \mathcal{P}_{d'} = \emptyset$이다.
4. (작은 예) $\operatorname{KTS}(3)$과 $\operatorname{KTS}(9)$가 있다. $|X| = 3$이면 $(X, \{X\})$가 $\operatorname{KTS}(3)$이다. $X = \{1, 2, \dots, 9\}$이면 다음 네 줄이 평행류로의 분해인 $\operatorname{KTS}(9)$가 있다.
   $$
   \begin{aligned}
   &\{1, 2, 3\},\ \{4, 5, 6\},\ \{7, 8, 9\} \\
   &\{1, 4, 7\},\ \{2, 5, 8\},\ \{3, 6, 9\} \\
   &\{1, 5, 9\},\ \{2, 6, 7\},\ \{3, 4, 8\} \\
   &\{1, 6, 8\},\ \{2, 4, 9\},\ \{3, 5, 7\}
   \end{aligned}
   $$
:::

:::english
$\operatorname{STS}(v)$ denotes a Steiner triple system of order $v$, where $v \ge 3$. $\mathscr{P}_3(X)$ is the set of all subsets of $X$ with $3$ elements. Partitions of a set are those of the item on partitions.

**Parallel class.** Let $X$ be a finite set and $\mathcal{P} \subseteq \mathscr{P}_3(X)$. If $\mathcal{P}$ is a partition of $X$, that is, if every point of $X$ lies in exactly one element of $\mathcal{P}$, then $\mathcal{P}$ is called a **parallel class** of $X$. The set of all lines parallel to one another in a finite affine plane is also called a parallel class, but here the term is used even when the points do not form a plane.

**Kirkman triple system.** Let $(X, \mathcal{L})$ be an $\operatorname{STS}(v)$. If there is a partition $\mathcal{R}$ of $\mathcal{L}$ all of whose elements are parallel classes of $X$, then $(X, \mathcal{L})$ is called a **Kirkman triple system of order $v$**, abbreviated $\operatorname{KTS}(v)$. Such an $\mathcal{R}$ is called a **resolution** of the triple system into parallel classes.

The following hold.

1. (Counts) If $\mathcal{R}$ is a resolution of an $\operatorname{STS}(v)$ into parallel classes, then $3 \mid v$, each parallel class has $\frac{v}{3}$ blocks, and $|\mathcal{R}| = \frac{v - 1}{2}$.
2. (Condition on the order) If a $\operatorname{KTS}(v)$ exists, then $v \equiv 3 \pmod 6$.
3. (A criterion) Let $v \ge 3$, let $X$ be a set with $v$ elements, and let $D$ be a finite set with $2\,|D| \le v - 1$. Suppose that a parallel class $\mathcal{P}_d$ of $X$ is given for each $d \in D$, and that for any distinct $x, y \in X$ there are at least one $d \in D$ and one $L \in \mathcal{P}_d$ with $x, y \in L$. If $\mathcal{L}$ is the union of all $\mathcal{P}_d$, then $(X, \mathcal{L})$ is a $\operatorname{KTS}(v)$, $\{\mathcal{P}_d : d \in D\}$ is a resolution into parallel classes, and $\mathcal{P}_d \cap \mathcal{P}_{d'} = \emptyset$ whenever $d \ne d'$.
4. (Small examples) A $\operatorname{KTS}(3)$ and a $\operatorname{KTS}(9)$ exist. If $|X| = 3$, then $(X, \{X\})$ is a $\operatorname{KTS}(3)$. If $X = \{1, 2, \dots, 9\}$, there is a $\operatorname{KTS}(9)$ having the following four lines as a resolution into parallel classes.
   $$
   \begin{aligned}
   &\{1, 2, 3\},\ \{4, 5, 6\},\ \{7, 8, 9\} \\
   &\{1, 4, 7\},\ \{2, 5, 8\},\ \{3, 6, 9\} \\
   &\{1, 5, 9\},\ \{2, 6, 7\},\ \{3, 4, 8\} \\
   &\{1, 6, 8\},\ \{2, 4, 9\},\ \{3, 5, 7\}
   \end{aligned}
   $$
:::

## 직관

여학생 열다섯 명이 날마다 세 명씩 다섯 줄로 산책을 한다고 합시다. 이레 동안 어느 두 사람도 꼭 한 번씩 같은 줄에 서게 하려면 어떻게 해야 할까요? 슈타이너 삼중계라면 세 명씩의 줄을 모두 모은 목록일 뿐입니다. 여기에는 요구가 하나 더 있습니다. 그 줄들을 날짜별로 나누어, 하루에 모든 학생이 한 줄씩 서게 해야 합니다. 하루치 줄이 평행류이고, 날짜표 전체가 평행류로의 분해입니다.

평행류라는 이름은 평면의 평행한 직선에서 왔다고 생각하면 기억하기 쉽습니다. 한 방향의 평행한 직선들은 서로 만나지 않으면서 평면의 모든 점을 덮습니다. (4)의 점 아홉 개가 그런 모양입니다. 숫자를 세 줄로 적은 판에서 첫 줄의 평행류는 가로줄, 둘째 줄은 세로줄이고, 나머지 두 줄은 판의 끝을 넘어가면 반대쪽으로 돌아오는 비스듬한 줄입니다.

(3)은 날짜표를 확인하는 방법입니다. 날마다 모두가 줄을 섰고, 날짜 수가 $\frac{v - 1}{2}$를 넘지 않고, 어느 두 사람도 한 번은 같은 줄에 섰다면, 두 번 같은 줄에 선 사람은 없습니다.

## 증명

:::idea
한 점은 평행류마다 블록 하나에 들므로, 평행류의 개수는 그 점을 담은 블록의 개수와 같다. (3)은 평행류의 블록을 모두 모은 족에 슈타이너 삼중계의 판정을 쓴다.
:::

:::hint
(3)에서 평행류 하나의 블록은 $\frac{v}{3}$개입니다. 블록을 날짜와 함께 모두 세면 몇 개 이하입니까?
:::

:::proof
**(1).** $\mathcal{P} \in \mathcal{R}$이라 하자. $X$의 점마다 그 점이 든 $\mathcal{P}$의 원소를 대응시키는 함수 $X \to \mathcal{P}$의 섬유는 $\mathcal{P}$의 원소 자신이고 원소가 $3$개씩이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $v = 3\,|\mathcal{P}|$이다. 이것은 $X$의 모든 평행류에서 성립하고, 이것을 (ㄱ)이라 하자. $x \in X$를 하나 잡자. $x$를 담은 $\mathcal{L}$의 블록에 그 블록이 든 $\mathcal{R}$의 원소를 대응시키면, 평행류마다 $x$를 담은 블록이 정확히 하나이므로 이 함수는 전단사이다. 슈타이너 삼중계의 (2)에 의해 $|\mathcal{R}| = \frac{v - 1}{2}$이다.

**(2).** (1)에 의해 $3 \mid v$이고, 슈타이너 삼중계의 (3)에 의해 $v$를 $6$으로 나눈 나머지는 $1$이거나 $3$이다. 나머지가 $1$이면 $3 \nmid v$이므로 나머지는 $3$이다.

**(3).** $T = \{(d, L) : d \in D,\ L \in \mathcal{P}_d\}$로 두고 $(d, L) \in T$에서의 값이 $L$인 족을 생각하자. 블록의 원소는 모두 $3$개이고, 서로 다른 두 점을 담은 첨수가 적어도 하나 있다. (ㄱ)에 의해 $|\mathcal{P}_d| = \frac{v}{3}$이므로 [[double-counting|두 가지로 세기]]의 (4)에 의해 $3\,|T| = |D|\,v$이고, 따라서 $6\,|T| = 2\,|D|\,v \le v(v - 1)$이다. 슈타이너 삼중계의 (4)에 의해 $(X, \mathcal{L})$은 $\operatorname{STS}(v)$이고, 첨수가 다르면 블록이 다르다. $L \in \mathcal{P}_d \cap \mathcal{P}_{d'}$이고 $d \ne d'$이면 첨수 $(d, L)$, $(d', L)$이 다른데 블록이 같으므로 어긋난다. 그러므로 평행류들은 서로소이고, $X \ne \emptyset$이므로 저마다 공집합이 아니며, 합집합이 $\mathcal{L}$이다. 곧 $\{\mathcal{P}_d : d \in D\}$는 $\mathcal{L}$의 분할이다.

**(4).** $|X| = 3$이면 $\{X\}$는 $X$의 평행류이고, 슈타이너 삼중계의 (1)에 의해 $(X, \{X\})$는 $\operatorname{STS}(3)$이다. $\{\{X\}\}$가 분해이다.

$X = \{1, \dots, 9\}$라 하자. 적은 네 줄은 저마다 $1$부터 $9$까지를 한 번씩 담으므로 평행류이고, 네 개이므로 $2 \cdot 4 \le 9 - 1$이다. (3)에 의해 서로 다른 두 수가 어느 블록에 함께 드는지만 보면 된다. $1$은 네 블록 $\{1, 2, 3\}$, $\{1, 4, 7\}$, $\{1, 5, 9\}$, $\{1, 6, 8\}$에서 나머지 여덟 수를 모두 만난다. 다른 수도 마찬가지이고, 만나는 순서대로 적으면 다음과 같다.
$$
\begin{aligned}
2 &: 1, 3;\ 5, 8;\ 6, 7;\ 4, 9 \\
3 &: 1, 2;\ 6, 9;\ 4, 8;\ 5, 7 \\
4 &: 5, 6;\ 1, 7;\ 3, 8;\ 2, 9 \\
5 &: 4, 6;\ 2, 8;\ 1, 9;\ 3, 7 \\
6 &: 4, 5;\ 3, 9;\ 2, 7;\ 1, 8 \\
7 &: 8, 9;\ 1, 4;\ 2, 6;\ 3, 5 \\
8 &: 7, 9;\ 2, 5;\ 3, 4;\ 1, 6 \\
9 &: 7, 8;\ 3, 6;\ 1, 5;\ 2, 4
\end{aligned}
$$
줄마다 자신을 뺀 여덟 수가 모두 있다.
:::

## 예시와 반례

:::example[나흘 동안의 조 편성]
아홉 명이 나흘 동안 세 명씩 조를 짜서 일한다고 합시다. (4)의 네 줄을 하루에 한 줄씩 쓰면 어느 두 사람도 꼭 하루만 같은 조가 됩니다. 한 사람은 하루에 두 명씩, 나흘 동안 여덟 명을 만납니다. 닷새째 조를 새로 짜면 이미 만난 두 사람이 다시 만날 수밖에 없습니다. (1)에 의해 날짜 수는 정확히 $\frac{9 - 1}{2} = 4$입니다.
:::

:::counterexample[점이 일곱 개나 열세 개이면]
$\operatorname{STS}(7)$과 $\operatorname{STS}(13)$은 있지만 커크먼 삼중계가 아닙니다. $7$과 $13$은 $3$의 배수가 아니어서, 모든 점을 세 개씩 겹치지 않게 묶는 하루치 묶음조차 만들 수 없습니다. 슈타이너 삼중계의 위수의 조건에서 나머지가 $1$인 경우가 통째로 빠집니다.
:::

:::counterexample[하루치 묶음만으로는]
$X = \{1, \dots, 9\}$에서 평행류 네 개를 잡았다고 해서 언제나 커크먼 삼중계가 되는 것은 아닙니다. 첫째 날과 둘째 날에 모두 $\{1, 2, 3\}$, $\{4, 5, 6\}$, $\{7, 8, 9\}$로 묶으면, $1$은 이틀 동안 같은 두 수만 만나고 남은 이틀에 만날 수 있는 수는 넷뿐이어서 여덟 수를 모두 만나지 못합니다.
:::

## 역사와 맥락

Dukes 와 Lamken 의 논문은 직관에서 말한 여학생 열다섯 명의 문제를 커크먼이 1850년에 냈다고 적고, 커크먼의 답을 표로 싣습니다.

## 확인 질문

:::check[$\operatorname{KTS}(15)$에는 블록이 모두 몇 개이고, 평행류는 몇 개이며, 평행류 하나에 블록이 몇 개 있습니까?]
블록은 $\frac{15 \cdot 14}{6} = 35$개, 평행류는 $\frac{15 - 1}{2} = 7$개, 평행류 하나에는 $\frac{15}{3} = 5$개입니다. $7 \cdot 5 = 35$로 맞습니다. 여학생 문제의 이레와 다섯 줄이 이것입니다.
:::

:::check[(3)에서 $2\,|D| \le v - 1$ 대신 $2\,|D| = v - 1$이라고 적지 않은 것이 결론을 넓혀 줍니까?]
아닙니다. 가정이 모두 성립하면 결론에서 $\{\mathcal{P}_d : d \in D\}$가 분해이고 $\mathcal{P}_d$가 서로 다르므로 (1)에 의해 $|D| = \frac{v - 1}{2}$입니다. 부등식은 확인하기 쉬운 꼴일 뿐입니다.
:::
