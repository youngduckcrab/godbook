---
title: 부분집합의 볼록 껍질
title_en: Convex Hull of a Set
aliases: [볼록 껍질, 볼록포, 볼록 계수, 볼록 결합, convex hull, convex combination]
kind: definition
field: convex-geometry
msc: ["52A20"]
level: undergrad
summary: 벡터공간의 부분집합 S 의 볼록 껍질은 S 의 유한 개의 점에 0 이상이고 합이 1 인 계수를 곱해 더한 점 전체이다. 이것이 S 를 품는 가장 작은 볼록집합이고 S 를 품는 볼록집합 전체의 교집합이라는 것, 점이 겹쳐도 되는 목록으로 계산해도 된다는 것, 선형사상과 평행이동이 볼록 껍질을 볼록 껍질로 옮긴다는 것, 점 하나를 더한 집합의 볼록 껍질은 그 점에서 그은 선분들로 이루어진다는 것을 증명한다.
requires: [set, subset, set-operations, function, image-and-preimage, family-of-sets, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, image-of-finite-set, disjoint-union-count, mathematical-induction, real-number-arithmetic, order-properties-of-reals, vector-space, vector-space-over-a-field, vector-space-basic-properties, real-function-space, standard-basis, linear-map, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, convex-set, geometric-simplex, archimedean-property]
sources:
  - ref: gallier-convex-sets
    loc: "2.1 Convex Sets, conv(S) 를 정하는 문단(Lemma 2.1 의 앞), Lemma 2.1 과 증명, pp.11–12; Lemma 2.1 뒤의 첫 문단, p.12; 3.1 Separation Theorems and Farkas Lemma, Proposition 3.4 뒤의 문단, p.25"
    checked: original
    note: "출처는 아핀공간 E 의 부분집합 S 의 볼록 껍질 C(S), conv(S) 를 S 를 품는 볼록집합 전체의 교집합으로 정하고, Lemma 2.1 에서 점의 가족 (a_i) 의 볼록 결합 Σ λ_i a_i 전체가 그 볼록 껍질이라고 진술한다. 증명은 볼록 결합을 두 점씩의 볼록 결합으로 귀납해 얻을 수 있다는 것과 볼록 결합 전체가 볼록 결합에 닫혀 있다는 것을 말로 적는다. 가족이 비면 계수의 합이 1 이라는 조건 때문에 볼록 결합 전체가 공집합이라는 것도 적는다. 이 항목은 순서를 바꾸어 볼록 결합 전체를 정의로 삼고, 교집합과 같다는 것을 (2)의 (iii)에 두었다. 가족이 아니라 유한 부분집합의 볼록 결합으로 정의하고, 출처의 가족 꼴은 (3)이다. 아핀공간 대신 실수 벡터공간에서 진술한다. 아핀 부분공간이 볼록이라는 것은 Lemma 2.1 뒤에 적혀 있고, 확인 질문 '부분공간의 볼록 껍질'이 쓰는 사실이다. 볼록성이 아핀사상의 상과 역상에서 보존된다는 것은 3.1절에 증명 없이 적혀 있고, (4)의 선형사상과 평행이동이 그 경우이다."
  - ref: habring-convex-optimization
    loc: "2.1 convex sets, Lemma 2.2, p.15; Definition 2.3, Lemma 2.4 와 증명, p.16; Example 2.5, pp.16–17; Lemma 2.6 (iv), p.18"
    checked: original
    note: "출처는 벡터공간 V 의 부분집합 C 의 볼록 껍질을 C 를 품는 볼록집합 전체의 교집합으로 정의하고(Definition 2.3), 자연수 n 과 C 의 점 x_1, …, x_n, 합이 1 인 0 이상의 계수로 만든 Σ λ_i x_i 전체와 같다는 것을 Lemma 2.4 로 증명한다. 증명은 양쪽 포함을 보이며, 볼록집합이 유한 개의 볼록 결합에 닫혀 있다는 사실을 쓴다. 출처는 그 사실을 Lemma 2.2 로 진술하고 증명은 연습으로 남긴다. (2)의 (ii)의 증명이 그 부분을 귀납으로 보인다. 출처의 점 x_i 는 겹쳐도 되므로 출처의 꼴은 이 항목의 (3)에 가깝다. 선형사상의 상과 역상이 볼록이라는 Lemma 2.6 (iv)는 (4)와 이어지고 증명은 연습으로 남겨져 있다. Example 2.5 는 벡터공간과 아핀 부분공간을 볼록집합의 예로 들고, 확인 질문 '부분공간의 볼록 껍질'이 같은 대상을 다룬다."
  - ref: lebl-basic-analysis-2
    loc: "8.1.4 Convexity, Example 8.1.21 과 Proposition 8.1.23 뒤 문단, p.17; Example 8.1.24, Proposition 8.1.25, p.18; Exercise 8.1.14, p.19"
    checked: original
    note: "출처는 벡터공간의 부분집합 S 의 convex hull co(S) 를 S 를 품는 볼록집합 전체의 교집합으로 정의하고 S 를 품는 가장 작은 볼록집합이라고 적는다. (2)의 (iii)이 그 정의와 이 항목의 정의가 같은 집합을 준다는 것이다. Example 8.1.24 는 ℝ 에서 {0, 1} 의 볼록 껍질이 [0, 1] 임을 보이고, (1)의 (ii)는 같은 내용을 벡터공간의 두 점에서 진술한다. Proposition 8.1.25 는 선형사상이 볼록집합을 볼록집합으로 보낸다는 것이고 (4)의 증명이 쓰는 사실이다. Exercise 8.1.14 는 ℝ² 의 세 점의 볼록 껍질을 구하는 문제이고, 예시 '세 점에서 두 점의 볼록 결합만 모은 집합'도 ℝ² 의 세 점의 볼록 껍질을 다룬다. Example 8.1.21 은 부분공간이 볼록이라는 것이고, 확인 질문 '부분공간의 볼록 껍질'이 쓰는 사실이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$V$는 [[vector-space|벡터공간]]이고 $0_V$는 그 영벡터이다. 볼록집합과 선분은 [[convex-set|볼록집합]]의 것이다. 유한집합 $I$와 함수 $u : I \to V$에 대한 $\sum_{i \in I} u(i)$는 덧셈군 $(V, +)$에서의 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]이고, 실숫값 함수 $t : I \to \mathbb{R}$에 대한 $\sum_{i \in I} t(i)$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

**볼록 계수.** $I$가 공집합이 아닌 유한집합이라 하자. 모든 $i \in I$에서 $t(i) \ge 0$이고 $\sum_{i \in I} t(i) = 1$인 함수 $t : I \to \mathbb{R}$를 $I$ 위의 **볼록 계수**(convex coefficients)라 한다.

**볼록 껍질.** $S \subseteq V$라 하자. 공집합이 아닌 유한집합 $A \subseteq S$와 $A$ 위의 볼록 계수 $t$가 있어 $x = \sum_{a \in A} t(a)\,a$인 $x \in V$ 전체의 집합을 $\operatorname{conv} S$로 쓰고 $S$의 **볼록 껍질**(convex hull)이라 한다. $S$는 유한집합이 아니어도 되고 공집합이어도 된다.

다음이 성립한다. 아래에서 $S, S' \subseteq V$이다.

1. (유한집합과 작은 경우)
   - (i) $S$가 공집합이 아닌 유한집합이면 $\operatorname{conv} S$는 $S$ 위의 볼록 계수 $t$로 $\sum_{a \in S} t(a)\,a$의 꼴로 쓰이는 점 전체의 집합이다. 따라서 $n$이 자연수이고 $V = \mathbb{R}^n$이면 $\operatorname{conv} S$는 [[geometric-simplex|기하적 단체]]의 $\operatorname{conv} S$와 같은 집합이다.
   - (ii) $\operatorname{conv} \emptyset = \emptyset$이고, $x, y \in V$이면 $\operatorname{conv}\{x, y\}$는 $x$와 $y$를 잇는 선분이다. 특히 $\operatorname{conv}\{x\} = \{x\}$이다.
2. (가장 작은 볼록집합)
   - (i) $S \subseteq \operatorname{conv} S$이고 $\operatorname{conv} S$는 볼록이다.
   - (ii) $D \subseteq V$가 볼록이고 $S \subseteq D$이면 $\operatorname{conv} S \subseteq D$이다.
   - (iii) $\operatorname{conv} S$는 $S$를 품는 $V$의 볼록집합 전체로 이루어진 집합족의 교집합이다.
   - (iv) $S$가 볼록인 것은 정확히 $\operatorname{conv} S = S$일 때이다.
   - (v) $S \subseteq S'$이면 $\operatorname{conv} S \subseteq \operatorname{conv} S'$이다. 또 $\operatorname{conv}(\operatorname{conv} S) = \operatorname{conv} S$이다.
3. (목록 꼴) $I$가 공집합이 아닌 유한집합이고 $p : I \to V$가 함수라 하자. $p$는 단사가 아니어도 된다. 곧 같은 점이 여러 번 나와도 된다. $p(I)$는 $p$의 [[image-and-preimage|상]]이다.
   - (i) $t$가 $I$ 위의 볼록 계수이면 $\sum_{i \in I} t(i)\,p(i) \in \operatorname{conv} p(I)$이다.
   - (ii) 거꾸로 $x \in \operatorname{conv} p(I)$이면 $x = \sum_{i \in I} t(i)\,p(i)$인 $I$ 위의 볼록 계수 $t$가 있다.
   - (iii) $D \subseteq V$가 볼록이고 모든 $i \in I$에서 $p(i) \in D$이면, $I$ 위의 모든 볼록 계수 $t$에 대하여 $\sum_{i \in I} t(i)\,p(i) \in D$이다.
4. (선형사상과 평행이동) $W$가 벡터공간이고 $T : V \to W$가 [[linear-map|선형사상]]이면 $T(\operatorname{conv} S) = \operatorname{conv} T(S)$이다. 또 $a \in V$이고 $S + a = \{s + a : s \in S\}$이면 $\operatorname{conv}(S + a) = \{x + a : x \in \operatorname{conv} S\}$이다.
5. (점 하나를 더하기) $S \ne \emptyset$이고 $y \in V$이면 $\operatorname{conv}(S \cup \{y\})$는 $x \in \operatorname{conv} S$이고 $0 \le \lambda \le 1$인 실수 $\lambda$에 대하여 $(1 - \lambda)x + \lambda y$의 꼴로 쓰이는 점 전체의 집합이다.
:::

:::english
$V$ is a vector space with zero vector $0_V$. Convex sets and line segments are as in the entry on convex sets. For a finite set $I$ and a function $u : I \to V$, $\sum_{i \in I} u(i)$ is the sum over a finite set in the additive group $(V, +)$, and for a real-valued function $t : I \to \mathbb{R}$, $\sum_{i \in I} t(i)$ is the sum over a finite set of real numbers.

**Convex coefficients.** Let $I$ be a nonempty finite set. A function $t : I \to \mathbb{R}$ with $t(i) \ge 0$ for all $i \in I$ and $\sum_{i \in I} t(i) = 1$ is called a set of **convex coefficients** on $I$.

**Convex hull.** Let $S \subseteq V$. The set of all $x \in V$ for which there are a nonempty finite set $A \subseteq S$ and convex coefficients $t$ on $A$ with $x = \sum_{a \in A} t(a)\,a$ is written $\operatorname{conv} S$ and called the **convex hull** of $S$. The set $S$ need not be finite and may be empty.

The following hold, where $S, S' \subseteq V$.

1. (Finite sets and small cases)
   - (i) If $S$ is a nonempty finite set, then $\operatorname{conv} S$ is the set of all points of the form $\sum_{a \in S} t(a)\,a$ with convex coefficients $t$ on $S$. Hence, if $n$ is a natural number and $V = \mathbb{R}^n$, $\operatorname{conv} S$ is the same set as the $\operatorname{conv} S$ of the entry on geometric simplices.
   - (ii) $\operatorname{conv} \emptyset = \emptyset$, and for $x, y \in V$, $\operatorname{conv}\{x, y\}$ is the line segment joining $x$ and $y$. In particular $\operatorname{conv}\{x\} = \{x\}$.
2. (The smallest convex set)
   - (i) $S \subseteq \operatorname{conv} S$, and $\operatorname{conv} S$ is convex.
   - (ii) If $D \subseteq V$ is convex and $S \subseteq D$, then $\operatorname{conv} S \subseteq D$.
   - (iii) $\operatorname{conv} S$ is the intersection of the family of all convex subsets of $V$ containing $S$.
   - (iv) $S$ is convex exactly when $\operatorname{conv} S = S$.
   - (v) If $S \subseteq S'$, then $\operatorname{conv} S \subseteq \operatorname{conv} S'$. Moreover $\operatorname{conv}(\operatorname{conv} S) = \operatorname{conv} S$.
3. (List form) Let $I$ be a nonempty finite set and $p : I \to V$ a function. The function $p$ need not be injective, that is, the same point may occur several times. $p(I)$ is the image of $p$.
   - (i) If $t$ is a set of convex coefficients on $I$, then $\sum_{i \in I} t(i)\,p(i) \in \operatorname{conv} p(I)$.
   - (ii) Conversely, if $x \in \operatorname{conv} p(I)$, then $x = \sum_{i \in I} t(i)\,p(i)$ for some convex coefficients $t$ on $I$.
   - (iii) If $D \subseteq V$ is convex and $p(i) \in D$ for all $i \in I$, then $\sum_{i \in I} t(i)\,p(i) \in D$ for all convex coefficients $t$ on $I$.
4. (Linear maps and translations) If $W$ is a vector space and $T : V \to W$ is a linear map, then $T(\operatorname{conv} S) = \operatorname{conv} T(S)$. If $a \in V$ and $S + a = \{s + a : s \in S\}$, then $\operatorname{conv}(S + a) = \{x + a : x \in \operatorname{conv} S\}$.
5. (Adding one point) If $S \ne \emptyset$ and $y \in V$, then $\operatorname{conv}(S \cup \{y\})$ is the set of all points of the form $(1 - \lambda)x + \lambda y$ with $x \in \operatorname{conv} S$ and a real number $\lambda$ with $0 \le \lambda \le 1$.
:::

## 직관

평면에 점을 여러 개 찍고 고무줄로 둘러싸면, 고무줄 안쪽이 그 점들의 볼록 껍질입니다. 이 그림에는 두 가지 설명이 들어 있습니다. 하나는 바깥에서 보는 설명으로, 점들을 품는 볼록집합 가운데 가장 작은 것입니다. 다른 하나는 안에서 만드는 설명으로, 점들에 무게를 얹어 얻는 무게중심 전체입니다. 이 항목은 안에서 만드는 쪽을 정의로 삼고, 바깥에서 보는 쪽과 같다는 것을 (2)의 (iii)에서 보입니다.

$S$가 무한집합이어도 무게는 한 번에 유한 개의 점에만 얹습니다. 유한 개만 더하기 때문에 정의에는 거리도 극한도 들어가지 않고, 아무 벡터공간에서나 뜻이 있습니다.

(3)은 계산을 편하게 하는 장치입니다. 정의는 유한 **집합** $A$ 위의 계수를 쓰므로 서로 다른 점에만 무게를 줍니다. 그런데 증명을 하다 보면 $p(1), p(2), \dots$처럼 이름이 붙은 점들이 나오고, 그 가운데 몇 개가 같은 점인지 모를 때가 많습니다. 같은 점에 얹은 무게를 합쳐도 무게의 총합은 그대로이므로, 겹치는 점이 있어도 결과는 볼록 껍질에 듭니다.

(5)는 볼록 껍질이 자라는 모습입니다. 이미 만든 볼록 껍질에 점 $y$ 하나를 더하면, $y$에서 이전 볼록 껍질의 모든 점으로 선분을 그어 채운 모양이 됩니다. 점을 하나씩 더해 가며 귀납할 때 이 꼴을 씁니다.

## 증명

:::idea
핵심은 (2)의 (ii)이다. 볼록집합의 정의는 두 점의 볼록 결합만 말하므로, 점 하나를 떼어 내 유한 개의 볼록 결합을 두 점의 볼록 결합으로 줄이는 귀납을 한다. (3)은 같은 점에 놓인 계수를 합치는 계산이고, (4)와 (5)의 한쪽 포함은 (2)의 (ii)를 알맞은 볼록집합에 쓴 것이다.
:::

:::hint
$x = \sum_{a \in A} t(a)\,a$에서 $A$의 한 점 $a_0$의 계수가 $1$보다 작으면, 나머지 계수를 그 합 $1 - t(a_0)$으로 나누어 $A - \{a_0\}$ 위의 볼록 계수를 만들 수 있습니다. 그러면 $x$는 $a_0$과 나머지 점들의 볼록 결합을 잇는 선분 위에 있습니다.
:::

:::hint
(4)에서 $\operatorname{conv} T(S) \subseteq T(\operatorname{conv} S)$를 보일 때 $T(S)$의 점마다 원래 점을 고를 필요가 없습니다. $T(\operatorname{conv} S)$는 $T(S)$를 품는 볼록집합입니다.
:::

:::proof
실숫값 함수의 합에 관한 번호는 [[sum-over-a-finite-set|유한집합 위의 합]](아래에서 "실수의 합")의 것이고, $V$에서의 합에 관한 번호는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]](아래에서 "군의 합")의 것이다. [[vector-space-over-a-field|체 위의 벡터공간]]의 (2)에 의해 $V$는 $\mathbb{R}$ 위의 벡터공간이므로 군의 합 (6)의 (ii)를 쓸 수 있다. 곧 유한집합 $Y$, 실수 $r$, 함수 $c : Y \to \mathbb{R}$, $w \in V$, $g : Y \to V$에 대하여 $r \sum_{y \in Y} g(y) = \sum_{y \in Y} r\,g(y)$이고 $\bigl(\sum_{y \in Y} c(y)\bigr) w = \sum_{y \in Y} c(y)\,w$이다. 이것을 (나)라 하자.

**영으로 넓히기 (가).** $A \subseteq B$가 $V$의 공집합이 아닌 유한 부분집합이고 $t$가 $A$ 위의 볼록 계수라 하자. $A$에서 $t$, $B - A$에서 $0$인 함수 $\hat{t} : B \to \mathbb{R}$는 $0$ 이상이고, 실수의 합 (5)의 (iii)에 의해 합이 $1$이며, 군의 합 (7)의 (iii)에 의해 $\sum_{b \in B} \hat{t}(b)\,b = \sum_{a \in A} t(a)\,a$이다. 곧 $\hat{t}$는 같은 점을 주는 $B$ 위의 볼록 계수이다.

**점 하나 떼어 내기 (다).** $A$가 $V$의 공집합이 아닌 유한 부분집합이고 $t$가 $A$ 위의 볼록 계수이며 $a_0 \in A$, $x = \sum_{a \in A} t(a)\,a$라 하자. $B = A - \{a_0\}$으로 두면 실수의 합 (5)의 (ii)와 (1)의 (iii), 군의 합 (7)의 (ii)와 (1)의 (iii)에 의해
$$
\begin{aligned}
1 &= t(a_0) + \sum_{a \in B} t(a), \\
x &= t(a_0)a_0 + \sum_{a \in B} t(a)\,a
\end{aligned}
$$
이다. $\sum_{a \in B} t(a) \ge 0$이므로 $t(a_0) \le 1$이다.

- $t(a_0) = 1$이면 $\sum_{a \in B} t(a) = 0$이다. $b \in B$이면 실수의 합 (5)의 (iii)을 $\{b\} \subseteq B$에 써서 $0 \le t(b) \le 0$이므로 $B$에서 $t$는 모두 $0$이고, 군의 합 (4)의 (iii)에 의해 $x = a_0$이다.
- $t(a_0) < 1$이면 $\lambda = 1 - t(a_0) = \sum_{a \in B} t(a) > 0$이므로 실수의 합 (1)의 (ii)에 의해 $B \ne \emptyset$이다. $s(a) = \lambda^{-1} t(a)$는 실수의 합 (4)의 (i)에 의해 $B$ 위의 볼록 계수이고, $w = \sum_{a \in B} s(a)\,a$로 두면 (나)에 의해 $x = (1 - \lambda)a_0 + \lambda w$이다. $0 < \lambda \le 1$이다.

**(1)의 (i)의 증명.** $S$가 공집합이 아닌 유한집합이라 하자. $S$ 위의 볼록 계수로 쓰이는 점은 정의에서 $A = S$로 두면 $\operatorname{conv} S$에 든다. 거꾸로 $x \in \operatorname{conv} S$이면 공집합이 아닌 유한집합 $A \subseteq S$ 위의 볼록 계수로 쓰이고, (가)에 의해 $S$ 위의 볼록 계수로도 쓰인다. 기하적 단체의 정의는 $\mathbb{R}^n$의 공집합이 아닌 유한집합 $S$에 대하여 바로 이 집합을 $\operatorname{conv} S$라 하므로 둘은 같다.

**(2)의 증명.** (i) $b \in S$이면 $A = \{b\}$와 $t(b) = 1$로, 실수의 합 (1)의 (iii)과 군의 합 (1)의 (iii)에 의해 $b \in \operatorname{conv} S$이다. $x, y \in \operatorname{conv} S$이고 $0 \le \lambda \le 1$이라 하자. $x$, $y$를 주는 유한집합을 $A$, $A'$이라 하면 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3에 의해 $B = A \cup A'$은 유한집합이고, (가)에 의해 $B$ 위의 볼록 계수 $t$, $t'$이 있어 $x = \sum_{b \in B} t(b)\,b$, $y = \sum_{b \in B} t'(b)\,b$이다. (나)와 군의 합 (4)의 (i)에 의해
$$
\begin{aligned}
&(1 - \lambda)x + \lambda y \\
&\quad = \sum_{b \in B} \bigl((1 - \lambda)t(b) + \lambda t'(b)\bigr) b
\end{aligned}
$$
이다. 계수는 $0$ 이상이고 실수의 합 (4)의 (i)에 의해 그 합은 $(1 - \lambda) + \lambda = 1$이다. $B \subseteq S$이므로 이 점은 $\operatorname{conv} S$에 든다.

(ii) $D$가 볼록이라 하자. 자연수 $m$에 대한 [[mathematical-induction|수학적 귀납법]]으로 "$A \subseteq D$가 원소가 $m$개인 유한집합이고 $t$가 $A$ 위의 볼록 계수이면 $\sum_{a \in A} t(a)\,a \in D$"를 보인다. $m = 1$이면 $A = \{a_0\}$이고 실수의 합 (1)의 (iii)에 의해 $t(a_0) = 1$이므로 이 점은 $a_0 \in D$이다. $m$에서 성립한다고 하고 $A$가 원소를 $m + 1$개 갖는다고 하자. $a_0 \in A$를 하나 잡고 $B = A - \{a_0\}$으로 두면 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $B$는 원소를 $m$개 갖는다. (다)에 의해 이 점은 $a_0$이거나, $0 < \lambda \le 1$과 $B$ 위의 볼록 계수로 쓰이는 점 $w$에 대하여 $(1 - \lambda)a_0 + \lambda w$이다. 앞의 경우는 $a_0 \in D$이고, 뒤의 경우는 귀납 가정에 의해 $w \in D$이므로 $D$가 볼록이라는 것에 의해 이 점은 $D$에 든다. 이로써 귀납이 끝난다. $S \subseteq D$이면 $S$의 공집합이 아닌 유한 부분집합은 모두 $D$의 부분집합이므로 $\operatorname{conv} S \subseteq D$이다.

(iii) $\mathcal{D}$를 $S$를 품는 $V$의 볼록집합 전체로 이루어진 [[family-of-sets|집합족]]이라 하자. (ii)와 그 항목의 (2)의 (ii)에 의해 $\operatorname{conv} S \subseteq \bigcap \mathcal{D}$이다. (i)에 의해 $\operatorname{conv} S \in \mathcal{D}$이므로 그 항목의 (1)에 의해 $\bigcap \mathcal{D} \subseteq \operatorname{conv} S$이다.

(iv) $S$가 볼록이면 (ii)에 $D = S$를 써서 $\operatorname{conv} S \subseteq S$이고, (i)에 의해 $S \subseteq \operatorname{conv} S$이다. 거꾸로 $\operatorname{conv} S = S$이면 (i)에 의해 $S$는 볼록이다.

(v) $S \subseteq S'$이면 $\operatorname{conv} S'$은 (i)에 의해 $S$를 품는 볼록집합이므로 (ii)에 의해 $\operatorname{conv} S \subseteq \operatorname{conv} S'$이다. $\operatorname{conv} S$는 볼록이므로 둘째 등식은 (iv)이다.

**(3)의 증명.** [[image-of-finite-set|유한집합의 상]]의 1에 의해 $p(I)$는 공집합이 아닌 유한집합이다. $b \in p(I)$마다 $I_b = \{i \in I : p(i) = b\}$로 두면 $I_b \ne \emptyset$이다. $I$ 위의 볼록 계수 $t$에 대하여 $s(b) = \sum_{i \in I_b} t(i)$로 두면, $s(b) \ge 0$이고 실수의 합 (6)에 의해 $\sum_{b \in p(I)} s(b) = 1$이며, 군의 합 (8)과 (나)에 의해
$$
\begin{aligned}
\sum_{i \in I} t(i)\,p(i) &= \sum_{b \in p(I)} \sum_{i \in I_b} t(i)\,b \\
&= \sum_{b \in p(I)} s(b)\,b
\end{aligned}
$$
이다. 이것을 (라)라 하자.

(i) (라)의 오른쪽은 정의에 의해 $\operatorname{conv} p(I)$에 든다.

(ii) (1)의 (i)에 의해 $x = \sum_{b \in p(I)} s(b)\,b$인 $p(I)$ 위의 볼록 계수 $s$가 있다. $i \in I$마다 $t(i) = |I_{p(i)}|^{-1} s(p(i))$로 정한다. $t(i) \ge 0$이고, $b \in p(I)$마다 실수의 합 (4)의 (iv)에 의해 $\sum_{i \in I_b} t(i) = |I_b|\,|I_b|^{-1} s(b) = s(b)$이다. 실수의 합 (6)에 의해 $\sum_{i \in I} t(i) = \sum_{b \in p(I)} s(b) = 1$이므로 $t$는 볼록 계수이고, (라)에 의해 $\sum_{i \in I} t(i)\,p(i) = x$이다.

(iii) $p(I) \subseteq D$이므로 (i)과 (2)의 (ii)에 의해 $\sum_{i \in I} t(i)\,p(i) \in \operatorname{conv} p(I) \subseteq D$이다.

**(1)의 (ii)의 증명.** 공집합의 부분집합은 공집합뿐이므로 $S = \emptyset$이면 정의의 $A$가 없고 $\operatorname{conv} \emptyset = \emptyset$이다. $x, y \in V$라 하고 $I = \{1, 2\}$, $p(1) = x$, $p(2) = y$로 둔다. $I$ 위의 볼록 계수는 $0 \le \tau \le 1$인 실수 $\tau$로 $t(1) = 1 - \tau$, $t(2) = \tau$인 함수와 같은 것이다(실수의 합 (5)의 (i)과 (1)의 (iii)에 의해 합이 $t(1) + t(2)$이다). 군의 합 (7)의 (i)과 (1)의 (iii)에 의해 $\sum_{i \in I} t(i)\,p(i) = (1 - \tau)x + \tau y$이므로, (3)의 (i)과 (ii)에 의해 $\operatorname{conv}\{x, y\}$는 이런 점 전체, 곧 $x$와 $y$를 잇는 선분이다. $x = y$이면 [[convex-set|볼록집합]]의 (1)에 의해 그 선분은 $\{x\}$이다.

**(4)의 증명.** $x = \sum_{a \in A} t(a)\,a \in \operatorname{conv} S$라 하자. $T$는 (T-합)에 의해 덧셈군 사이의 준동형이므로 군의 합 (5)의 (i)과 (T-배)에 의해 $Tx = \sum_{a \in A} t(a)\,Ta$이다. $a \in A$에 $Ta$를 대응시키는 함수의 상은 $T(A) \subseteq T(S)$이므로 (3)의 (i)과 (2)의 (v)에 의해 $Tx \in \operatorname{conv} T(A) \subseteq \operatorname{conv} T(S)$이다. 거꾸로 (2)의 (i)과 볼록집합의 (2)의 (iii)에 의해 $T(\operatorname{conv} S)$는 $T(S)$를 품는 $W$의 볼록집합이므로 (2)의 (ii)에 의해 $\operatorname{conv} T(S) \subseteq T(\operatorname{conv} S)$이다.

$a \in V$와 $E \subseteq V$에 대하여 $E + a = \{x + a : x \in E\}$로 쓴다. $\operatorname{conv} S + a$는 볼록집합의 (2)의 (iv)에 의해 볼록이고 $S + a$를 품으므로 $\operatorname{conv}(S + a) \subseteq \operatorname{conv} S + a$이다. 이것을 $S + a$와 $-a$에 쓰면 $(S + a) + (-a) = S$이므로 $\operatorname{conv} S \subseteq \operatorname{conv}(S + a) + (-a)$이고, 양쪽의 점에 $a$를 더하면 $\operatorname{conv} S + a \subseteq \operatorname{conv}(S + a)$이다.

**(5)의 증명.** $x \in \operatorname{conv} S$이고 $0 \le \lambda \le 1$이면 (2)의 (v)와 (i)에 의해 $x$와 $y$는 볼록집합 $\operatorname{conv}(S \cup \{y\})$에 들므로 $(1 - \lambda)x + \lambda y$도 거기에 든다. 거꾸로 $z = \sum_{a \in A} t(a)\,a$이고 $A \subseteq S \cup \{y\}$라 하자. $y \notin A$이면 $A \subseteq S$이므로 $z \in \operatorname{conv} S$이고 $z = (1 - 0)z + 0y$이다. $y \in A$이면 $a_0 = y$로 (다)를 쓴다. $t(y) = 1$이면 $z = y$이고, $S \ne \emptyset$이므로 $S$의 점 $x$ 하나를 잡으면 $x \in \operatorname{conv} S$이고 $z = (1 - 1)x + 1y$이다. $t(y) < 1$이면 (다)의 $B = A - \{y\}$는 $S$의 공집합이 아닌 유한 부분집합이고 $w \in \operatorname{conv} S$이며, $\lambda = t(y)$로 두면 $z = (1 - \lambda)w + \lambda y$이다.
:::

## 예시와 반례

:::example[정수 전체의 볼록 껍질]
벡터공간 $\mathbb{R}$에서 $\operatorname{conv} \mathbb{Z} = \mathbb{R}$입니다. 실수 $x$에 대하여 $m \le x \le n$이고 $m < n$인 정수 $m$, $n$이 있으면 $\tau = (x - m)(n - m)^{-1}$은 $0$ 이상 $1$ 이하이고 $x = (1 - \tau)m + \tau n$입니다. 그런 정수는 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $|x| < n$인 자연수 $n$을 잡고 $m = -n$으로 두면 됩니다. 무한집합의 볼록 껍질이지만 점마다 쓴 정수는 두 개입니다.
:::

:::example[세 점에서 두 점의 볼록 결합만 모은 집합]
$\mathbb{R}^2$의 [[standard-basis|표준기저]] $e_1$, $e_2$로 $S = \{0_{\mathbb{R}^2}, e_1, e_2\}$라 하면 $z = \tfrac{1}{3}0_{\mathbb{R}^2} + \tfrac{1}{3}e_1 + \tfrac{1}{3}e_2 = (\tfrac{1}{3}, \tfrac{1}{3})$은 $\operatorname{conv} S$에 듭니다. 그러나 $z$는 $S$의 두 점을 잇는 어느 선분에도 들지 않습니다. $0_{\mathbb{R}^2}$과 $e_1$을 잇는 선분의 점은 둘째 성분이 $0$, $0_{\mathbb{R}^2}$과 $e_2$를 잇는 선분의 점은 첫째 성분이 $0$이고, $e_1$과 $e_2$를 잇는 선분의 점은 두 성분의 합이 $1$인데 $z$의 두 성분의 합은 $\tfrac{2}{3}$이기 때문입니다. 볼록 껍질을 정의할 때 두 점이 아니라 유한 개의 점을 허락하는 까닭입니다.
:::

:::counterexample[S 가 공집합일 때의 (5)]
$V = \mathbb{R}$, $S = \emptyset$, $y = 0$이면 $\operatorname{conv}(S \cup \{y\}) = \{0\}$입니다. 그러나 $\operatorname{conv} S = \emptyset$이어서 $x \in \operatorname{conv} S$인 점이 없으므로 (5)의 오른쪽 집합은 공집합입니다. 증명에서 $S \ne \emptyset$은 $z = y$인 경우에 짝이 될 $x$를 잡는 데 쓰였습니다.
:::

:::counterexample[교집합의 볼록 껍질]
$\mathbb{R}$에서 $S = \{0, 2\}$, $S' = \{1\}$이면 $S \cap S' = \emptyset$이므로 $\operatorname{conv}(S \cap S') = \emptyset$입니다. 그러나 $1 = \tfrac{1}{2} \cdot 0 + \tfrac{1}{2} \cdot 2$이므로 $\operatorname{conv} S \cap \operatorname{conv} S' = \{1\}$입니다. (2)의 (v)에 의해 $\operatorname{conv}(S \cap S') \subseteq \operatorname{conv} S \cap \operatorname{conv} S'$은 늘 성립하지만 이 예에서는 같지 않습니다.
:::

## 확인 질문

:::check[같은 점이 두 번 나오는 목록]
$x, y \in V$이고 $x \ne y$라 합시다. $I = \{1, 2, 3\}$, $p(1) = p(2) = x$, $p(3) = y$이고 $t(1) = \tfrac{1}{2}$, $t(2) = t(3) = \tfrac{1}{4}$이면, $\sum_{i \in I} t(i)\,p(i)$를 $\{x, y\}$ 위의 볼록 계수로 쓰면 무엇입니까?

---

같은 점 $x$에 놓인 무게를 합치면 $s(x) = \tfrac{1}{2} + \tfrac{1}{4} = \tfrac{3}{4}$이고 $s(y) = \tfrac{1}{4}$입니다. 합은 $1$이고 점은 $\tfrac{3}{4}x + \tfrac{1}{4}y$입니다. (3)의 (i)의 증명이 하는 계산이 이것입니다.
:::

:::check[부분공간의 볼록 껍질]
$U$가 $V$의 부분공간이면 $\operatorname{conv} U$는 무엇입니까?

---

$U$ 자신입니다. [[convex-set|볼록집합]]의 (2)의 (i)에 의해 부분공간은 볼록이고, (2)의 (iv)에 의해 볼록집합의 볼록 껍질은 자기 자신입니다.
:::
