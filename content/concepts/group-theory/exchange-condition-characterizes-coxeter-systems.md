---
title: 교환 조건은 콕세터 계를 특징짓는다
title_en: The Exchange Condition Characterizes Coxeter Systems
aliases: [교환 조건의 특징짓기, 콕세터 계의 판정, 교환 조건에서 얻는 표시, characterization of Coxeter systems, exchange condition implies Coxeter system]
kind: theorem
field: group-theory
msc: ["20F55"]
level: undergrad
summary: "제곱이 1 이고 서로 다르며 항등원이 아닌 생성원의 열에 대하여, 콕세터 계라는 것과 교환 조건을 만족한다는 것과 삭제 조건을 만족한다는 것은 서로 같다. 이때 콕세터 행렬은 두 생성원의 곱의 위수로 정해진다. 낱말의 글자를 지울 수 있다는 것만 보이면 군의 표시를 얻는다."
requires: [set, function, injective-surjective-bijective, group, group-homomorphism, group-isomorphism, order-of-an-element, subgroup-generated-by-a-subset, coxeter-matrix-and-coxeter-group, coxeter-system, geometric-form-of-a-coxeter-matrix, length-and-positive-roots, reflections-and-strong-exchange, exchange-and-deletion-conditions, matsumoto-theorem, monoid, infinite-coxeter-group-examples, symmetric-group, cycle-permutation]
proof: full
sources:
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.3 Reduced Words and Weak Order, Theorem 2.3.1, p.19"
    checked: original
    note: "세 조건이 서로 같다는 진술은 출처와 같다. 출처는 증명을 다른 책으로 미루고, 이 항목은 마쓰모토 정리의 모노이드 꼴을 써서 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 교환 조건과 마쓰모토 정리의 증명, 예의 낱말 계산을 다시 따지고 설명 글의 거짓 문장을 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계와 표준 계는 [[coxeter-system|콕세터 계]], 교환 조건을 만족하는 생성열은 [[matsumoto-theorem|마쓰모토 정리]]의 것이고, 낱말, 곱, 길이 $\operatorname{len}$, 가장 짧은 낱말, 글자를 지우는 것도 그 항목에서와 같은 말로 쓴다. $n$은 $0$ 이상인 정수이다.

$W$가 군이고 $s_1, \dots, s_n$이 $W$의 원소의 열이며, $\{s_1, \dots, s_n\}$이 $W$를 생성한다고 하자. 모든 $i$에서 $s_i^2 = 1$, $s_i \ne 1$이고 $i \ne j$이면 $s_i \ne s_j$라 하자. $s_is_j$의 위수가 유한하면 그 위수를, 무한하면 $\infty$를 $m(i, j)$라 하자. 다음이 성립한다.

1. $m(i, j)$를 성분으로 하는 $M$은 크기가 $n$인 콕세터 행렬이다.
2. 다음 네 조건은 서로 동치이다.
   - (i) $(W; s_1, \dots, s_n)$은 $M$의 콕세터 계이다.
   - (ii) $(W; s_1, \dots, s_n)$은 어떤 콕세터 행렬의 콕세터 계이다.
   - (iii) (교환 조건) $s_1, \dots, s_n$은 $W$의 교환 조건을 만족하는 생성열이다. 곧 $i_1 \cdots i_k$가 $w$의 가장 짧은 낱말이고 $\operatorname{len}(s_iw) \le \operatorname{len}(w)$이면 $s_iw$는 $i_1 \cdots i_k$에서 글자 하나를 지운 낱말의 곱이다.
   - (iv) (삭제 조건) $i_1 \cdots i_k$가 곱이 $w$인 낱말이고 $\operatorname{len}(w) < k$이면, 어떤 두 자리의 글자를 모두 지운 낱말의 곱이 $w$이다.
:::

:::english
Coxeter systems and standard systems, and generating sequences satisfying the exchange condition, are as in their entries; words, products, the length $\operatorname{len}$, reduced words and deletion of letters are used in the same sense as in the entry on Matsumoto's theorem. $n$ is an integer with $n \ge 0$.

Let $W$ be a group and $s_1, \dots, s_n$ a sequence of elements of $W$ such that $\{s_1, \dots, s_n\}$ generates $W$. Suppose $s_i^2 = 1$ and $s_i \ne 1$ for all $i$, and $s_i \ne s_j$ if $i \ne j$. Let $m(i, j)$ be the order of $s_is_j$ if it is finite, and $\infty$ otherwise. The following hold.

(1) The $M$ with entries $m(i, j)$ is a Coxeter matrix of size $n$.

(2) The following four conditions are equivalent. (i) $(W; s_1, \dots, s_n)$ is a Coxeter system of $M$. (ii) $(W; s_1, \dots, s_n)$ is a Coxeter system of some Coxeter matrix. (iii) (Exchange condition) $s_1, \dots, s_n$ is a generating sequence of $W$ satisfying the exchange condition: if $i_1 \cdots i_k$ is a reduced word of $w$ and $\operatorname{len}(s_iw) \le \operatorname{len}(w)$, then $s_iw$ is the product of the word obtained from $i_1 \cdots i_k$ by deleting one letter. (iv) (Deletion condition) If $i_1 \cdots i_k$ is a word with product $w$ and $\operatorname{len}(w) < k$, then for some two places the word obtained by deleting both letters has product $w$.
:::

## 직관

열쇠가 여러 개 달린 자물쇠를 새로 샀는데 설명서가 없다고 합시다. 몇 번 돌려 보니 두 개씩의 움직임은 알겠습니다. 셋을 함께 돌릴 때만 나타나는 숨은 규칙이 또 있을까요? 군의 표시를 찾는 일이 이와 같습니다. 두 생성원씩의 관계는 위수를 재면 알지만, 그것이 관계의 전부라는 것은 따로 증명해야 합니다.

이 정리는 숨은 규칙이 없다는 것을 알아보는 방법을 줍니다. 생성원을 하나 곱해 길이가 늘지 않으면 반드시 글자 하나가 지워진다는 것만 확인하면 됩니다. 군이 치환이나 행렬로 주어져 있으면 이 확인은 표시를 직접 다루는 것보다 쉬울 때가 많습니다.

증명의 요점은 사전 만들기입니다. $W$의 원소마다 가장 짧은 낱말을 골라 $W(M)$의 원소로 옮깁니다. 낱말을 어떻게 골라도 같은 원소로 옮겨진다는 것이 마쓰모토 정리이고, 이 사전이 곱셈을 지킨다는 것을 교환 조건이 보장합니다.

## 증명

:::idea
(iii)에서 (i)로 가는 것이 핵심입니다. 표준 계의 생성원 $t_1, \dots, t_n$은 땋임 관계를 만족하므로 마쓰모토 정리의 (3)이 함수 $f : W \to W(M)$을 줍니다. $f(s_iw) = t_if(w)$를 보이면 $f$는 준동형이고, $W(M) \to W$의 자연스러운 준동형의 역입니다.
:::

:::hint
$\operatorname{len}(s_iw) > \operatorname{len}(w)$이면 가장 짧은 낱말 앞에 $i$를 붙이면 됩니다. 그렇지 않으면 $w' = s_iw$에 같은 말을 해 보세요.
:::

:::hint
(iv)에서 (iii)으로 갈 때는 낱말 $i\,i_1 \cdots i_k$에 삭제 조건을 쓰세요. 지워지는 두 글자 가운데 하나는 맨 앞의 $i$여야 합니다. 왜 그런가요?
:::

:::proof
**(1)** $s_i^2 = 1$이므로 $m(i, i) = 1$이다. $i \ne j$이면 $s_i \ne s_j = s_j^{-1}$이므로 $s_is_j \ne 1$이고 $m(i, j) \ne 1$이다. $s_js_i = (s_is_j)^{-1}$이므로 $m(i, j) = m(j, i)$이다.

**(2)** (i)이면 (ii)인 것은 분명하다.

*(ii)이면 (iii)과 (iv).* 마쓰모토 정리의 (1)이 (iii)이고 교환 조건과 삭제 조건의 (2)가 (iv)이다.

*(iv)이면 (iii).* $i_1 \cdots i_k$가 $w$의 가장 짧은 낱말이고 $\operatorname{len}(s_iw) \le \operatorname{len}(w) = k$라 하자. 낱말 $i\,i_1 \cdots i_k$는 곱이 $s_iw$이고 길이가 $k + 1$이므로 (iv)에 의해 두 글자를 지워도 곱이 $s_iw$이다. 지워진 글자가 모두 $i_1, \dots, i_k$ 가운데 있으면, 남은 낱말의 맨 앞의 $i$를 떼어 $w$가 길이 $k - 2$인 낱말의 곱이 되므로 모순이다. 따라서 맨 앞의 $i$와 어떤 $i_p$가 지워지고, $s_iw$는 $i_1 \cdots i_k$에서 $p$번째 글자를 지운 낱말의 곱이다.

*(iii)이면 (i).* $W(M)$의 표준 생성원을 $t_1, \dots, t_n$이라 하자. $s_1, \dots, s_n$은 $M$의 관계를 지키므로 $h(t_i) = s_i$인 준동형 $h : W(M) \to W$가 있다. $i \ne j$이고 $m(i, j)$가 유한하면 $\operatorname{alt}_{m(i,j)}(t_i, t_j) = \operatorname{alt}_{m(i,j)}(t_j, t_i)$이므로([[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]]의 (4)), 마쓰모토 정리의 (3)을 군 $G = W(M)$과 $g_i = t_i$에 쓸 수 있다. 그 함수를 $f : W \to W(M)$이라 하자.

모든 $i$와 $w \in W$에서 $f(s_iw) = t_if(w)$임을 보인다. $\operatorname{len}(s_iw) > \operatorname{len}(w)$이면, $w$의 가장 짧은 낱말 앞에 $i$를 붙인 낱말의 길이는 $\operatorname{len}(w) + 1 \le \operatorname{len}(s_iw)$이므로 $s_iw$의 가장 짧은 낱말이다. 따라서 $f(s_iw) = t_if(w)$이다. $\operatorname{len}(s_iw) \le \operatorname{len}(w)$이면 (iii)에 의해 $w' = s_iw$는 길이 $\operatorname{len}(w) - 1$인 낱말의 곱이므로 $\operatorname{len}(w') < \operatorname{len}(w) = \operatorname{len}(s_iw')$이다. 앞의 경우를 $w'$에 쓰면 $f(w) = t_if(w')$이고, $t_i^2 = 1$이므로 $f(s_iw) = f(w') = t_if(w)$이다.

$v \in W$를 $v = s_{i_1} \cdots s_{i_k}$로 쓰면 이것을 되풀이하여 $f(vw) = t_{i_1} \cdots t_{i_k}f(w)$이다. $w = 1$로 두면 $f(v) = t_{i_1} \cdots t_{i_k}$이므로 $f(vw) = f(v)f(w)$이고 $f$는 준동형이다. $f(h(t_i)) = t_i$이고 $h(f(s_i)) = s_i$이며 $t_1, \dots, t_n$과 $s_1, \dots, s_n$은 각각 $W(M)$과 $W$를 생성하므로, $f \circ h$와 $h \circ f$는 항등함수이다. 따라서 $h$는 $t_i$를 $s_i$로 보내는 동형사상이고, 콕세터 계의 (1)에 의해 (i)이 성립한다.
:::

## 예시와 반례

:::example[정사각형의 대칭]
정사각형의 대칭군에서 이웃한 두 거울의 반사 $s_1$, $s_2$는 곱의 위수가 $4$이고 군을 생성합니다. 원소는 $8$개이고 길이가 $0, 1, 2, 3, 4$인 원소가 $1, 2, 2, 2, 1$개입니다. 콕세터 행렬과 콕세터 군의 (5)의 (iii)에 의해 이것은 $m(1, 2) = 4$인 콕세터 계이므로, (2)에 의해 낱말의 글자를 지우는 두 조건을 모두 만족합니다. 예를 들어 $w = s_1 s_2 s_1 s_2$이면 $s_2 w$의 길이는 $3$이고, $s_2 w = s_2 \cdot s_2 s_1 s_2 s_1 = s_1 s_2 s_1$은 $1\,2\,1\,2$에서 마지막 글자를 지운 것입니다.
:::

:::counterexample[위수만으로는 정해지지 않는 군]
대칭군 $S_4$를 세 호환 $a = (1\ 2)$, $b = (1\ 3)$, $c = (1\ 4)$로 생성합시다. 둘씩의 곱의 위수는 모두 $3$입니다. $M$은 $m(1, 2) = m(1, 3) = m(2, 3) = 3$인 콕세터 행렬이고 [[infinite-coxeter-group-examples|무한한 콕세터 군의 예]]의 (3)에 의해 $W(M)$은 무한군이므로, $S_4$는 $M$의 콕세터 계가 아닙니다. (2)에 의해 세 호환은 어떤 콕세터 행렬의 콕세터 계도 이루지 않고, 교환 조건도 만족하지 않습니다. 둘씩의 관계 말고도 숨은 관계 $(abac)^2 = 1$이 있습니다.
:::

## 확인 질문

:::check[증명의 어느 곳에서 $s_i$들이 서로 다르다는 가정을 썼는가?]
(1)에서 $m(i, j) \ne 1$을 보일 때 썼고, 마쓰모토 정리도 이 가정을 씁니다. $s_1 = s_2$이면 $m(1, 2) = 1$이 되어 $M$은 콕세터 행렬이 아닙니다. 콕세터 계의 생성원은 언제나 서로 다르므로 빼도 되는 가정이 아닙니다.
:::

:::check[$W = \{1, s\}$이고 $n = 1$, $s_1 = s$이면 교환 조건은 무엇을 말하는가?]
$w = s$의 가장 짧은 낱말은 $1$이고 $s_1w = 1$의 길이는 $0$입니다. $1$은 글자 하나를 지운 빈 낱말의 곱이므로 조건이 성립합니다. $w = 1$이면 $s_1w$가 더 길어 확인할 것이 없습니다. 정리에 의해 $W$는 크기가 $1$인 콕세터 행렬의 콕세터 계입니다.
:::
