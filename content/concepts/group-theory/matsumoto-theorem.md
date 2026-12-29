---
title: 마쓰모토 정리
title_en: Matsumoto's Theorem
aliases: [마츠모토 정리, 땋임 바꾸기, 가장 짧은 낱말의 연결성, 교환 조건을 만족하는 생성열, Matsumoto theorem, Matsumoto-Tits theorem, braid moves, reduced words are connected by braid moves]
kind: theorem
field: group-theory
msc: ["20F55"]
level: undergrad
summary: "같은 원소의 두 가장 짧은 낱말은 땋임 바꾸기만 유한 번 해서 서로 옮길 수 있다. 따라서 모노이드의 원소들이 땋임 관계를 만족하면, 가장 짧은 낱말을 따라 곱한 값은 낱말을 고르는 것과 상관없다. 증명은 생성원이 교환 조건을 만족한다는 것만 쓴다."
requires: [set, set-operations, function, mathematical-induction, even-and-odd, group, laws-of-exponents, order-of-an-element, finite-product-in-a-group, subgroup-generated-by-a-subset, monoid, word-length-and-half-planes, coxeter-matrix-and-coxeter-group, coxeter-system, geometric-form-of-a-coxeter-matrix, length-and-positive-roots, reflections-and-strong-exchange, exchange-and-deletion-conditions]
proof: full
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "1 Coxeter groups, 1.8, p.13; Theorem 1.9, p.13–14; 9 Cosets of parabolic subgroups, 9.2, p.39"
    checked: original
    note: "(2)가 출처의 정리이고 증명의 뼈대도 출처의 것이다. 첫 글자를 번갈아 붙인 낱말의 열을 만들고, 이어지지 않는다고 하면 두 생성원만 쓴 낱말에 이른다. 출처는 콕세터 군에서 진술하고, 이 항목은 증명이 교환 조건만 쓴다는 것을 드러내려고 교환 조건을 만족하는 생성열에서 진술한다. 귀납의 짜임도 하나의 주장으로 모아 다시 적었다. 글자의 집합이 가장 짧은 표현을 고르는 것과 상관없다는 (4)는 9.2 에 있고, 출처도 이 정리에서 얻는다."
  - ref: geck-malle-reflection-groups
    loc: "2.2. Theorem, p.11; 2.8, p.14"
    checked: original
    note: "(3)의 모노이드 꼴의 첫 문장과 (4)의 글자의 집합이 출처의 정리와 예 (1)에 해당한다. 출처는 증명 없이 문헌을 가리킨다. 예시 '부분집합의 모노이드'의 모노이드는 예 (1)의 것이다. 길이가 더해지는 두 원소의 곱에서 값이 곱해진다는 (3)의 마지막 문장은 2.8 에서 쓰인다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.6절, Tits' Lemma, p.31"
    checked: original
    note: "가장 짧은 낱말들이 땋임 바꾸기로 이어진다는 (2)를 증명 없이 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 교환 조건과 마쓰모토 정리의 증명, 예의 낱말 계산을 다시 따지고 설명 글의 거짓 문장을 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
번갈은 곱 $\operatorname{alt}_q(g, h)$는 [[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]], 콕세터 계는 [[coxeter-system|콕세터 계]], 모노이드는 [[monoid|모노이드]]의 것이다. $n$은 $0$ 이상인 정수이다.

$W$가 군이고 $s_1, \dots, s_n$이 $W$의 원소의 열이며, $\{s_1, \dots, s_n\}$이 $W$를 생성하고 모든 $i$에서 $s_i^2 = 1$이라 하자. 이때 낱말, 낱말의 곱, 길이 $\operatorname{len}$, 가장 짧은 낱말을 [[length-and-positive-roots|길이와 뒤집히는 양근]]에서와 같은 말로 정하고, 글자를 지우는 것은 [[reflections-and-strong-exchange|콕세터 계의 반사와 강한 교환]]에서와 같다.

**교환 조건.** $s_1, \dots, s_n$이 $W$의 **교환 조건을 만족하는 생성열**인 것은 정확히 위의 가정에 더해 다음 두 조건이 성립할 때이다.

- 모든 $i$에서 $s_i \ne 1$이고, $i \ne j$이면 $s_i \ne s_j$이다.
- $i_1 \cdots i_k$가 $w \in W$의 가장 짧은 낱말이고 $\operatorname{len}(s_iw) \le \operatorname{len}(w)$이면, $s_iw$는 $i_1 \cdots i_k$에서 글자 하나를 지운 낱말의 곱이다.

이때 $s_is_j$의 위수가 유한하면 그 위수를, 무한하면 $\infty$를 $m(i, j)$로 쓴다. $i \ne j$이면 $s_is_j \ne 1$이므로 $m(i, j)$는 $2$ 이상인 정수이거나 $\infty$이다.

**땋임 바꾸기.** $i \ne j$이고 $m(i, j)$가 유한할 때, 낱말 안에서 $i$로 시작해 $i$와 $j$가 번갈아 나오는 이어진 $m(i, j)$개의 글자를, $j$로 시작해 번갈아 나오는 $m(i, j)$개의 글자로 바꾸는 것을 **땋임 바꾸기**(braid move)라 한다. 낱말 $\mathbf{i}$에서 땋임 바꾸기를 $0$번 이상 유한 번 해서 낱말 $\mathbf{j}$를 얻을 수 있으면 $\mathbf{i} \sim \mathbf{j}$로 쓴다.

$s_1, \dots, s_n$이 $W$의 교환 조건을 만족하는 생성열이라 하자. 다음이 성립한다. 다만 (1)은 콕세터 계에 관한 것이다.

1. (콕세터 계) $(W'; s'_1, \dots, s'_n)$이 콕세터 행렬 $M$의 콕세터 계이면 $s'_1, \dots, s'_n$은 $W'$의 교환 조건을 만족하는 생성열이고, $m(i, j)$는 $M$의 성분이다.
2. (**땋임 바꾸기로 이어진다**) $\mathbf{i} \sim \mathbf{j}$이면 두 낱말은 길이와 곱이 같다. $\mathbf{i}$와 $\mathbf{j}$가 같은 원소의 가장 짧은 낱말이면 $\mathbf{i} \sim \mathbf{j}$이다.
3. (**모노이드로 옮기기**) $G$가 모노이드이고 $g_1, \dots, g_n \in G$가, $i \ne j$이고 $m(i, j)$가 유한한 모든 $i$, $j$에서
   $$
   g_ig_jg_i \cdots = g_jg_ig_j \cdots
   $$
   (양변 모두 $m(i, j)$개의 곱)를 만족한다고 하자. 그러면 $w$의 모든 가장 짧은 낱말 $i_1 \cdots i_k$에서 $f(w) = g_{i_1} \cdots g_{i_k}$인 함수 $f : W \to G$가 정확히 하나 있다. $f(1)$은 $G$의 항등원이고 $f(s_i) = g_i$이며, $\operatorname{len}(ww') = \operatorname{len}(w) + \operatorname{len}(w')$이면 $f(ww') = f(w)f(w')$이다.
4. (글자의 집합) $w \in W$의 가장 짧은 낱말에 나오는 글자 전체의 집합은 가장 짧은 낱말을 고르는 것과 상관없다. 이 집합을 $\operatorname{J}(w)$로 쓴다. $\operatorname{J}(w) \subseteq \{1, \dots, n\}$이다.
:::

:::english
The alternating product $\operatorname{alt}_q(g, h)$, Coxeter systems and monoids are as in their entries. $n$ is an integer with $n \ge 0$.

Let $W$ be a group and $s_1, \dots, s_n$ a sequence of elements of $W$ such that $\{s_1, \dots, s_n\}$ generates $W$ and $s_i^2 = 1$ for all $i$. Words, products of words, the length $\operatorname{len}$ and reduced words are then defined in the same terms as in the entry on length and inverted positive roots, and deletion of letters as in the entry on strong exchange.

**Exchange condition.** $s_1, \dots, s_n$ is a **generating sequence of $W$ satisfying the exchange condition** if, in addition, the following two conditions hold. First, $s_i \ne 1$ for all $i$, and $s_i \ne s_j$ if $i \ne j$. Second, if $i_1 \cdots i_k$ is a reduced word of $w \in W$ and $\operatorname{len}(s_iw) \le \operatorname{len}(w)$, then $s_iw$ is the product of the word obtained from $i_1 \cdots i_k$ by deleting one letter.

In this case $m(i, j)$ denotes the order of $s_is_j$ if it is finite, and $\infty$ otherwise. If $i \ne j$ then $s_is_j \ne 1$, so $m(i, j)$ is an integer $\ge 2$ or $\infty$.

**Braid moves.** Let $i \ne j$ with $m(i, j)$ finite. Replacing $m(i, j)$ consecutive letters of a word in which $i$ and $j$ alternate, beginning with $i$, by the $m(i, j)$ letters in which they alternate, beginning with $j$, is called a **braid move**. We write $\mathbf{i} \sim \mathbf{j}$ if the word $\mathbf{j}$ can be obtained from the word $\mathbf{i}$ by finitely many braid moves, possibly none.

Let $s_1, \dots, s_n$ be a generating sequence of $W$ satisfying the exchange condition. The following hold; (1) is about Coxeter systems.

(1) (Coxeter systems) If $(W'; s'_1, \dots, s'_n)$ is a Coxeter system of a Coxeter matrix $M$, then $s'_1, \dots, s'_n$ is a generating sequence of $W'$ satisfying the exchange condition, and the $m(i, j)$ are the entries of $M$.

(2) (**Connected by braid moves**) If $\mathbf{i} \sim \mathbf{j}$, the two words have the same length and the same product. If $\mathbf{i}$ and $\mathbf{j}$ are reduced words of the same element, then $\mathbf{i} \sim \mathbf{j}$.

(3) (**Transfer to a monoid**) Let $G$ be a monoid and let $g_1, \dots, g_n \in G$ satisfy $g_ig_jg_i \cdots = g_jg_ig_j \cdots$ (products of $m(i, j)$ factors on both sides) for all $i \ne j$ with $m(i, j)$ finite. Then there is exactly one function $f : W \to G$ with $f(w) = g_{i_1} \cdots g_{i_k}$ for every reduced word $i_1 \cdots i_k$ of $w$. Here $f(1)$ is the identity of $G$, $f(s_i) = g_i$, and $f(ww') = f(w)f(w')$ whenever $\operatorname{len}(ww') = \operatorname{len}(w) + \operatorname{len}(w')$.

(4) (Set of letters) The set of all letters occurring in a reduced word of $w \in W$ does not depend on the choice of the reduced word. We write $\operatorname{J}(w)$ for this set; $\operatorname{J}(w) \subseteq \{1, \dots, n\}$.
:::

## 직관

같은 곳으로 가는 지름길이 여럿 있을 때, 한 지름길을 조금씩 고쳐 다른 지름길로 바꿀 수 있을까요? 중간에 먼 길로 돌아가는 일 없이 말입니다. 바둑판 모양의 길에서는 됩니다. 한 모퉁이에서 "오른쪽, 위"를 "위, 오른쪽"으로 바꾸는 일만 되풀이하면 어느 지름길이든 다른 지름길로 옮겨집니다. 마쓰모토 정리는 콕세터 군에서도 그렇다는 것이고, 모퉁이를 돌아가는 방법이 땋임 바꾸기입니다.

쓸모는 (3)에 있습니다. 원소마다 값을 하나씩 정하고 싶은데, 값을 가장 짧은 낱말로 계산한다고 합시다. 낱말이 여럿이면 값도 여럿일까 걱정됩니다. 이 정리에 따르면 땋임 바꾸기 한 번에 값이 바뀌지 않는지만 확인하면 됩니다. 생성원 두 개씩의 유한한 확인으로 모든 원소와 모든 낱말의 확인을 대신합니다.

(3)에서 $g_i^2$이 무엇인지는 묻지 않습니다. 가장 짧은 낱말만 쓰므로 같은 두 글자가 이웃하는 일이 없기 때문입니다. 그래서 군이 아니라 모노이드여도 됩니다.

## 증명

:::idea
첫 글자나 마지막 글자가 같은 두 낱말은 그 글자를 떼고 귀납법을 쓰면 이어집니다. 첫 글자가 $a$와 $b$로 다르면, 교환 조건으로 한 낱말의 맨 앞에 $b$를 붙이고 글자 하나를 지웁니다. 지워진 글자가 마지막 글자가 아니면 두 낱말을 이어 주는 다리가 생깁니다. 늘 마지막 글자만 지워진다면 앞에서부터 $a$, $b$가 번갈아 쌓여 결국 두 글자만 쓴 낱말이 되고, 그것은 땋임 관계 자체입니다.
:::

:::hint
$i_1 \cdots i_k$와 $j_1 \cdots j_k$에서 $a = i_1$, $b = j_1$이라 하고, $\operatorname{len}(s_bw) < \operatorname{len}(w)$에 교환 조건을 쓰면 $w$의 $b$로 시작하는 새 낱말이 생깁니다. 이 낱말은 $j_1 \cdots j_k$와 첫 글자가 같습니다. $i_1 \cdots i_k$와는 언제 마지막 글자가 같나요?
:::

:::hint
$r$번째 단계의 낱말을 "앞의 $r$개는 $a$와 $b$가 번갈고 $r$번째가 $b$이며, 그 뒤에 $i_1 \cdots i_{k-r}$이 온다"로 적고 $r$에 대한 귀납법을 쓰세요.
:::

:::hint
$r = k - 1$인 낱말과 $r = k$인 낱말의 곱이 같다는 데서 $\operatorname{alt}_k(s_a, s_b) = \operatorname{alt}_k(s_b, s_a)$를 얻습니다. $k$와 $m(a, b)$는 어떤 관계인가요?
:::

:::proof
$n = 0$이면 낱말은 빈 낱말뿐이어서 모두 분명하다. $n \ge 1$이라 하자. $n \ge 1$일 때 길이는 [[word-length-and-half-planes|낱말의 길이와 반쪽들]]의 $\operatorname{wl}$이고 그 항목의 (1)은 생성원의 제곱이 $1$이라는 것만 쓰므로, $\operatorname{len}(w) - 1 \le \operatorname{len}(s_iw) \le \operatorname{len}(w) + 1$이다. 또 가장 짧은 낱말에서 이웃한 글자 몇 개를 떼어 낸 낱말은 가장 짧은 낱말이다. 더 짧은 낱말로 바꾸어 넣으면 전체도 짧아지기 때문이다.

**(1)** 콕세터 계에서 $s'_i \ne 1$이고 $\{s'_1, \dots, s'_n\}$은 $W'$을 생성하며 제곱은 $1$이다. [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]]의 (5)에 의해 $s'_i$는 서로 다르고 $m(i, j)$는 $M$의 성분이다. 길이는 정확히 $1$만큼 바뀌므로 $\operatorname{len}(s'_iw) \le \operatorname{len}(w)$이면 $\operatorname{len}(s'_iw) < \operatorname{len}(w)$이고, [[exchange-and-deletion-conditions|교환 조건과 삭제 조건]]의 (1)에 의해 둘째 조건이 성립한다.

**(2)** $m = m(i, j)$가 유한하면 $(s_is_j)^m = 1$이고, 콕세터 행렬과 콕세터 군의 (4)에 의해 $\operatorname{alt}_m(s_i, s_j) = \operatorname{alt}_m(s_j, s_i)$이다. 따라서 땋임 바꾸기는 낱말의 길이와 곱을 바꾸지 않는다. 땋임 바꾸기는 되돌릴 수 있으므로 $\mathbf{i} \sim \mathbf{j}$이면 $\mathbf{j} \sim \mathbf{i}$이고, $\mathbf{i} \sim \mathbf{j}$이고 $\mathbf{j} \sim \mathbf{l}$이면 $\mathbf{i} \sim \mathbf{l}$이다.

둘째 문장을 길이 $k = \operatorname{len}(w)$에 대한 귀납법으로 보인다. $k = 0$이면 낱말은 하나이고, $k = 1$이면 $s_i$가 서로 다르므로 낱말은 하나이다. $k \ge 2$이고 길이가 $k - 1$인 원소에서 성립한다고 하자.

*첫 글자나 마지막 글자가 같은 경우.* $w$의 두 가장 짧은 낱말의 첫 글자가 같으면, 그 글자를 뗀 두 낱말은 같은 원소의 길이 $k - 1$인 가장 짧은 낱말이므로 귀납 가정에 의해 이어진다. 앞에 같은 글자를 다시 붙여도 땋임 바꾸기는 그대로 할 수 있으므로 처음 두 낱말도 이어진다. 마지막 글자가 같을 때도 같다.

이제 $\mathbf{i} = i_1 \cdots i_k$와 $\mathbf{j} = j_1 \cdots j_k$가 $w$의 가장 짧은 낱말이고 $\mathbf{i} \sim \mathbf{j}$가 아니라고 하자. 위의 경우에 의해 $a = i_1$과 $b = j_1$은 다르다. $0 \le r \le k$에 대하여 길이가 $k$인 낱말 $\mathbf{x}_r$를 다음과 같이 정한다. 앞의 $r$개의 글자는 $a$와 $b$가 번갈아 나오며 $r$번째가 $b$이고, 그 뒤의 $k - r$개는 $i_1 \cdots i_{k-r}$이다. 곧 $\mathbf{x}_0 = \mathbf{i}$, $\mathbf{x}_1 = b\,i_1 \cdots i_{k-1}$, $\mathbf{x}_2 = a\,b\,i_1 \cdots i_{k-2}$이다. $\mathbf{x}_r$의 첫 글자는 $r$이 짝수이면 $a$, 홀수이면 $b$이다. $r < k$이면 $\mathbf{x}_{r+1}$은 $\mathbf{x}_r$에서 마지막 글자를 지우고, 맨 앞에 $a$와 $b$ 가운데 $\mathbf{x}_r$의 첫 글자가 아닌 것을 붙인 낱말이다.

*주장.* $0 \le r \le k$인 모든 $r$에서 $\mathbf{x}_r$는 $w$의 가장 짧은 낱말이고, $r$이 짝수이면 $\mathbf{x}_r \sim \mathbf{i}$, 홀수이면 $\mathbf{x}_r \sim \mathbf{j}$이다.

$r$에 대한 귀납법을 쓴다. $r = 0$이면 분명하다. $r < k$이고 $r$에서 성립한다고 하자. $r$이 짝수이면 $c = b$, $\mathbf{l} = \mathbf{j}$로, 홀수이면 $c = a$, $\mathbf{l} = \mathbf{i}$로 두자. $\mathbf{l}$은 $w$의 가장 짧은 낱말이고 첫 글자가 $c$이므로 $\operatorname{len}(s_cw) \le k - 1$이다. 교환 조건을 $w$의 가장 짧은 낱말 $\mathbf{x}_r$에 쓰면, $\mathbf{x}_r$에서 어떤 $p$번째 글자를 지운 낱말의 곱이 $s_cw$이다. 이 낱말의 맨 앞에 $c$를 붙인 낱말을 $\mathbf{y}$라 하면, $\mathbf{y}$는 곱이 $w$이고 길이가 $k$이므로 $w$의 가장 짧은 낱말이다. $\mathbf{y}$와 $\mathbf{l}$은 첫 글자가 같으므로 $\mathbf{y} \sim \mathbf{l}$이다. $p < k$이면 $\mathbf{y}$와 $\mathbf{x}_r$는 마지막 글자가 같으므로 $\mathbf{x}_r \sim \mathbf{y} \sim \mathbf{l}$이다. 그런데 $\mathbf{x}_r$는 $r$이 짝수이면 $\mathbf{i}$와, 홀수이면 $\mathbf{j}$와 이어지므로 어느 경우에나 $\mathbf{i} \sim \mathbf{j}$가 되어 가정에 어긋난다. 따라서 $p = k$이고 $\mathbf{y} = \mathbf{x}_{r+1}$이다. $\mathbf{x}_{r+1} \sim \mathbf{l}$이므로 $r + 1$에서도 주장이 성립한다.

*마무리.* $\mathbf{x}_k$는 $a$와 $b$가 번갈아 나오고 $b$로 끝나는 낱말이고, $\mathbf{x}_{k-1}$은 앞의 $k - 1$개가 번갈아 나오며 $b$로 끝난 뒤 $i_1 = a$가 오므로 $a$와 $b$가 번갈아 나오고 $a$로 끝나는 낱말이다. 두 낱말의 곱은 모두 $w$이므로 $\operatorname{alt}_k(s_a, s_b) = \operatorname{alt}_k(s_b, s_a)$이고, 콕세터 행렬과 콕세터 군의 (4)에 의해 $(s_as_b)^k = 1$이다. 따라서 $m = m(a, b)$는 유한하고 $m \le k$이다. $m < k$이면, $\mathbf{x}_k$의 앞의 $m$개의 글자에 땋임 바꾸기를 했을 때 $m$번째 글자가 $m + 1$번째 글자와 같아진다. 이 둘을 지우면 곱이 $w$이고 길이가 $k - 2$인 낱말이 생겨 모순이다. 그러므로 $m = k$이고, $\mathbf{x}_k$와 $\mathbf{x}_{k-1}$은 땋임 바꾸기 한 번으로 옮겨진다. 주장에 의해 둘 가운데 하나는 $\mathbf{i}$와, 다른 하나는 $\mathbf{j}$와 이어지므로 $\mathbf{i} \sim \mathbf{j}$이고, 이것은 가정에 어긋난다. 따라서 언제나 $\mathbf{i} \sim \mathbf{j}$이다.

**(3)** 낱말 $\mathbf{i} = i_1 \cdots i_k$에 대해 $g_{\mathbf{i}}$를 $g_{i_1}, \dots, g_{i_k}$를 왼쪽부터 차례로 곱한 것이라 하고, 빈 낱말에는 $G$의 항등원을 둔다. $\mathbf{i}$ 뒤에 $\mathbf{j}$를 이어 붙인 낱말을 $\mathbf{i}\mathbf{j}$라 하면 $g_{\mathbf{i}\mathbf{j}} = g_{\mathbf{i}}g_{\mathbf{j}}$이다. $\mathbf{j}$의 길이가 $0$이면 분명하고, $\mathbf{j} = \mathbf{j}'c$이면 귀납 가정과 결합법칙에 의해 $g_{\mathbf{i}\mathbf{j}} = (g_{\mathbf{i}}g_{\mathbf{j}'})g_c = g_{\mathbf{i}}(g_{\mathbf{j}'}g_c) = g_{\mathbf{i}}g_{\mathbf{j}}$이기 때문이다. 그래서 가정에 의해 땋임 바꾸기는 $g_{\mathbf{i}}$를 바꾸지 않는다. (2)에 의해 $w$의 모든 가장 짧은 낱말 $\mathbf{i}$에서 $g_{\mathbf{i}}$는 같은 값이므로, 그 값을 $f(w)$로 정하면 된다. 가장 짧은 낱말은 언제나 있으므로 이런 $f$는 하나뿐이다. $1$의 가장 짧은 낱말은 빈 낱말이고 $s_i$의 가장 짧은 낱말은 $i$이다. $\operatorname{len}(ww') = \operatorname{len}(w) + \operatorname{len}(w')$이면 두 가장 짧은 낱말을 이어 붙인 것이 $ww'$의 가장 짧은 낱말이므로 $f(ww') = f(w)f(w')$이다.

**(4)** 땋임 바꾸기는 $i$와 $j$가 모두 나오는 자리를 $i$와 $j$가 모두 나오는 것으로 바꾸므로($m(i, j) \ge 2$이다) 나오는 글자의 집합을 바꾸지 않는다. (2)에 의해 성립한다.
:::

## 예시와 반례

:::example[가장 짧은 낱말을 모두 찾기]
$m(1, 2) = m(2, 3) = 3$, $m(1, 3) = 2$에서 $w = s_1 s_2 s_1 s_3$이라 합시다. 낱말 $1\,2\,1\,3$에 $1\,2\,1 \to 2\,1\,2$를 쓰면 $2\,1\,2\,3$이고, $1\,3 \to 3\,1$을 쓰면 $1\,2\,3\,1$입니다. 이 셋에서 다시 바꿀 수 있는 자리를 찾아도 새 낱말은 나오지 않습니다. (2)에 의해 $w$의 가장 짧은 낱말은 이 셋뿐이고, 글자의 집합은 언제나 $\{1, 2, 3\}$입니다.
:::

:::example[부분집합의 모노이드]
$G$를 $\{1, \dots, n\}$의 부분집합 전체의 집합이라 하고 합집합을 연산으로 하면 모노이드입니다. $g_i = \{i\}$는 땋임 관계를 만족합니다. 양변이 모두 $\{i, j\}$이기 때문입니다. (3)이 주는 $f(w)$는 글자의 집합 $\operatorname{J}(w)$입니다. $g_i g_i = g_i$이므로 $G$에서는 $g_i^2$이 항등원이 아니지만 상관없습니다.
:::

:::counterexample[가장 짧지 않은 낱말끼리]
$m(1, 2) = 3$에서 $1\,1$과 $2\,2$는 곱이 모두 $1$이고 길이도 같지만, 어느 쪽에도 땋임 바꾸기를 할 자리가 없어 서로 옮길 수 없습니다. (2)의 둘째 문장에는 가장 짧은 낱말이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[$m(i, j) = \infty$인 두 생성원만 쓴 원소의 가장 짧은 낱말은 몇 개인가?]
하나입니다. $i$와 $j$ 사이에는 땋임 바꾸기가 없고, (4)에 의해 다른 글자가 끼어들 수도 없습니다. (2)에 의해 가장 짧은 낱말은 서로 땋임 바꾸기로 이어져야 하므로 하나뿐입니다.
:::

:::check[원소 $w$의 가장 짧은 낱말에 글자 $1$이 나오는 횟수는 낱말을 고르는 것과 상관없는가?]
상관이 있을 수 있습니다. $m(1, 2) = 3$에서 $1\,2\,1$에는 $1$이 두 번, $2\,1\,2$에는 한 번 나옵니다. $m(i, j)$가 홀수인 땋임 바꾸기는 두 글자의 횟수를 바꿉니다. $m(1, j)$가 모든 $j \ne 1$에서 짝수이거나 $\infty$이면 $1$이 나오는 횟수는 바뀌지 않습니다.
:::
