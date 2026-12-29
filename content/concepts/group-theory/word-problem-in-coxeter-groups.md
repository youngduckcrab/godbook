---
title: 콕세터 군의 낱말 문제
title_en: The Word Problem in Coxeter Groups
aliases: [낱말 문제, 낱말 문제의 풀이, 티츠의 낱말 문제 풀이, 낱말 줄이기, word problem for Coxeter groups, Tits solution of the word problem]
kind: theorem
field: group-theory
msc: ["20F55", "20F10"]
level: undergrad
summary: "콕세터 계의 낱말이 가장 짧지 않으면, 땋임 바꾸기를 몇 번 한 뒤에 이웃한 같은 두 글자가 나타난다. 그 두 글자를 지우는 일을 되풀이하면 가장 짧은 낱말에 이르고, 두 낱말의 곱이 같은 원소인지를 유한 번의 확인으로 알 수 있다."
requires: [set, finite-set, number-of-functions, well-ordering-principle, mathematical-induction, group, coxeter-matrix-and-coxeter-group, coxeter-system, length-and-positive-roots, exchange-and-deletion-conditions, matsumoto-theorem]
proof: full
sources:
  - ref: geck-malle-reflection-groups
    loc: "2.2. Theorem, p.11"
    checked: original
    note: "출처는 이 정리 뒤에 가장 짧지 않은 표현에서 인수 몇 개를 지워 가장 짧은 표현을 얻는다는 것을 증명 없이 적는다. 이 항목은 같은 정리에서, 땋임 바꾸기와 이웃한 같은 두 글자를 지우는 것만으로 충분하다는 것을 증명한다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.6절, Tits' Lemma, p.31"
    checked: original
    note: "가장 짧은 낱말들이 땋임 바꾸기로 이어진다는 것을 적고, 티츠가 이것을 낱말 문제를 푸는 데 썼다고 덧붙인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 교환 조건과 마쓰모토 정리의 증명, 예의 낱말 계산을 다시 따지고 설명 글의 거짓 문장을 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계는 [[coxeter-system|콕세터 계]], 낱말과 그 곱, 길이 $\operatorname{len}$, 가장 짧은 낱말은 [[length-and-positive-roots|길이와 뒤집히는 양근]], 땋임 바꾸기와 기호 $\sim$은 [[matsumoto-theorem|마쓰모토 정리]]의 것이다. $(W; s_1, \dots, s_n)$은 콕세터 행렬 $M$의 콕세터 계이다. 낱말에서 이웃한 두 글자가 같을 때 그 둘을 지우는 것을 **겹글자 지우기**라 한다. 땋임 바꾸기와 겹글자 지우기는 모두 낱말의 곱을 바꾸지 않는다.

다음이 성립한다. $\mathbf{i}$, $\mathbf{j}$는 낱말이다.

1. (**겹글자가 나타난다**) $\mathbf{i}$가 가장 짧은 낱말이 아니면, 이웃한 두 글자가 같은 곳이 있고 $\mathbf{i} \sim \mathbf{l}$인 낱말 $\mathbf{l}$이 있다.
2. (가장 짧은지 가리기) $\mathbf{i}$가 가장 짧은 낱말인 것은 정확히 $\mathbf{i} \sim \mathbf{l}$인 모든 낱말 $\mathbf{l}$에서 이웃한 두 글자가 언제나 다를 때이다. $\mathbf{i} \sim \mathbf{l}$인 낱말 $\mathbf{l}$은 유한 개이다.
3. (**같은 원소인지 가리기**) $\mathbf{i}$에서 땋임 바꾸기와 겹글자 지우기를 유한 번 하여 곱이 같은 가장 짧은 낱말 $\mathbf{i}'$을 얻을 수 있고, $\mathbf{j}$에서도 그런 $\mathbf{j}'$을 얻을 수 있다. $\mathbf{i}'$과 $\mathbf{j}'$을 이렇게 얻은 어떤 낱말이라 해도, $\mathbf{i}$와 $\mathbf{j}$의 곱이 같은 것은 정확히 $\mathbf{i}' \sim \mathbf{j}'$일 때이다. 특히 $\mathbf{i}$의 곱이 $1$인 것은 정확히 $\mathbf{i}'$이 빈 낱말일 때이다.
:::

:::english
Coxeter systems, words and their products, the length $\operatorname{len}$, reduced words, braid moves and the symbol $\sim$ are as in their entries. $(W; s_1, \dots, s_n)$ is a Coxeter system of a Coxeter matrix $M$. Deleting two equal adjacent letters of a word is called **cancelling a double letter**. Neither braid moves nor cancelling a double letter changes the product of a word.

The following hold, for words $\mathbf{i}$, $\mathbf{j}$.

(1) (**A double letter appears**) If $\mathbf{i}$ is not reduced, there is a word $\mathbf{l}$ with $\mathbf{i} \sim \mathbf{l}$ which has two equal adjacent letters.

(2) (Deciding reducedness) $\mathbf{i}$ is reduced if and only if in every word $\mathbf{l}$ with $\mathbf{i} \sim \mathbf{l}$ any two adjacent letters are different. There are only finitely many words $\mathbf{l}$ with $\mathbf{i} \sim \mathbf{l}$.

(3) (**Deciding equality of elements**) From $\mathbf{i}$ one can obtain, by finitely many braid moves and cancellations of double letters, a reduced word $\mathbf{i}'$ with the same product, and likewise $\mathbf{j}'$ from $\mathbf{j}$. For any words $\mathbf{i}'$ and $\mathbf{j}'$ obtained in this way, $\mathbf{i}$ and $\mathbf{j}$ have the same product if and only if $\mathbf{i}' \sim \mathbf{j}'$. In particular the product of $\mathbf{i}$ is $1$ if and only if $\mathbf{i}'$ is the empty word.
:::

## 직관

엉킨 실을 풀 때 가장 힘든 것은, 풀기 위해 잠시 더 엉키게 해야 할 때입니다. 언제까지 더 엉키게 해야 하는지 알 수 없기 때문입니다. 생성원과 관계로 정한 군에서 낱말을 줄이는 일도 그렇습니다. 낱말을 더 길게 만들었다가 다시 줄여야만 답이 나올 수 있고, 얼마나 길게 만들어야 하는지 미리 알 방법이 없을 수 있습니다.

콕세터 군에서는 그런 일이 없습니다. 길이를 그대로 두는 땋임 바꾸기만 하다가 같은 글자가 이웃하면 지웁니다. 낱말은 결코 길어지지 않습니다. 길이가 정해진 낱말은 유한 개이므로, 모두 뒤져 보아 겹글자가 나오지 않으면 더 줄일 수 없다고 자신 있게 말할 수 있습니다.

## 증명

:::idea
낱말을 앞에서부터 읽다가 처음으로 가장 짧지 않게 되는 글자를 찾습니다. 그 앞까지는 가장 짧은 낱말이고, 그 곱에는 문제의 글자로 끝나는 가장 짧은 낱말이 있습니다. 마쓰모토 정리로 앞부분을 그 낱말로 바꾸면 겹글자가 생깁니다.
:::

:::hint
$i_1 \cdots i_p$가 가장 짧지 않은 가장 작은 $p$를 잡고 $u = s_{i_1} \cdots s_{i_{p-1}}$로 두세요. $\operatorname{len}(us_{i_p})$는 $\operatorname{len}(u)$보다 큰가요, 작은가요?
:::

:::hint
교환 조건과 삭제 조건의 (4)는 $\operatorname{len}(us_i) < \operatorname{len}(u)$일 때 무엇이 있다고 말하나요?
:::

:::proof
땋임 바꾸기가 곱을 바꾸지 않는다는 것은 마쓰모토 정리의 (2)이고, 겹글자 지우기는 $s_i^2 = 1$이므로 곱을 바꾸지 않는다. 콕세터 계의 생성원은 교환 조건을 만족하는 생성열이므로(같은 항목의 (1)) 그 항목의 (2)를 쓸 수 있다.

**(1)** $\mathbf{i} = i_1 \cdots i_k$가 가장 짧은 낱말이 아니라 하자. $i_1 \cdots i_p$가 가장 짧은 낱말이 아닌 $p$ 가운데 가장 작은 것을 $p$라 하자. 빈 낱말은 가장 짧은 낱말이므로 $p \ge 1$이고, $\mathbf{u} = i_1 \cdots i_{p-1}$은 가장 짧은 낱말이다. $u$를 $\mathbf{u}$의 곱, $i = i_p$라 하면 $\operatorname{len}(u) = p - 1$이고 $\operatorname{len}(us_i) < p$이다. $\operatorname{len}(us_i)$는 $p$이거나 $p - 2$이므로 $\operatorname{len}(us_i) < \operatorname{len}(u)$이다. 교환 조건과 삭제 조건의 (4)에 의해 $u$의 가장 짧은 낱말 가운데 마지막 글자가 $i$인 $\mathbf{u}'$이 있고, 마쓰모토 정리의 (2)에 의해 $\mathbf{u} \sim \mathbf{u}'$이다. $\mathbf{i}$의 앞부분 $\mathbf{u}$에 같은 땋임 바꾸기를 하면 $\mathbf{u}'\,i\,i_{p+1} \cdots i_k$를 얻고, 이 낱말에는 이웃한 두 글자 $i\,i$가 있다.

**(2)** $\mathbf{i}$가 가장 짧은 낱말이고 $\mathbf{i} \sim \mathbf{l}$이면 $\mathbf{l}$은 길이와 곱이 같으므로 가장 짧은 낱말이다. 겹글자가 있으면 지워서 더 짧아지므로 $\mathbf{l}$에는 겹글자가 없다. 거꾸로는 (1)이다. $\mathbf{i} \sim \mathbf{l}$이면 두 낱말의 길이는 같고, 길이가 $k$인 낱말은 $n^k$개뿐이므로([[number-of-functions|함수의 개수]]) 이런 $\mathbf{l}$은 유한 개이다.

**(3)** $\mathbf{i}$가 가장 짧은 낱말이면 $\mathbf{i}' = \mathbf{i}$로 둔다. 아니면 (1)에 의해 땋임 바꾸기 뒤에 겹글자를 지워 길이가 $2$만큼 작은 낱말을 얻는다. 길이는 $0$ 이상이므로 이 일은 유한 번 만에 가장 짧은 낱말에서 끝난다. $\mathbf{i}' \sim \mathbf{j}'$이면 두 낱말의 곱이 같고, 따라서 $\mathbf{i}$와 $\mathbf{j}$의 곱이 같다. 거꾸로 $\mathbf{i}$와 $\mathbf{j}$의 곱이 같으면 $\mathbf{i}'$과 $\mathbf{j}'$은 같은 원소의 가장 짧은 낱말이므로 마쓰모토 정리의 (2)에 의해 $\mathbf{i}' \sim \mathbf{j}'$이다. $1$의 가장 짧은 낱말은 빈 낱말뿐이므로 마지막 문장이 성립한다.
:::

## 예시와 반례

:::example[낱말 하나를 끝까지 줄이기]
$m(1, 2) = m(2, 3) = 3$, $m(1, 3) = 2$에서 낱말 $3\,1\,2\,1\,3\,2$를 봅시다. 겹글자는 없습니다. 땋임 바꾸기와 겹글자 지우기를 이어서 해 보면
$$
\begin{aligned}
3\,1\,2\,1\,3\,2 &\sim 3\,1\,2\,3\,1\,2 \\
&\sim 1\,3\,2\,3\,1\,2 \\
&\sim 1\,2\,3\,2\,1\,2 \\
&\sim 1\,2\,3\,1\,2\,1
\end{aligned}
$$
입니다. 이 다섯 낱말에는 겹글자가 없습니다. 양근을 세면 마지막 낱말의 곱은 여섯 양근을 모두 뒤집으므로 길이가 $6$이고, 처음 낱말도 가장 짧습니다. 여기에 글자 $1$을 하나 더 붙이면 마지막 줄 뒤에서 바로 $1\,1$이 생겨 $1\,2\,3\,1\,2$로 줄어듭니다.
:::

:::example[관계가 유한한 쌍이 하나도 없을 때]
서로 다른 모든 $i$, $j$에서 $m(i, j) = \infty$이면 땋임 바꾸기가 없습니다. 낱말이 가장 짧은 것은 정확히 이웃한 두 글자가 언제나 다를 때이고, 원소마다 가장 짧은 낱말은 하나뿐입니다. 겹글자를 지우는 순서를 달리해도 끝에 남는 낱말은 같습니다.
:::

:::counterexample[겹글자가 없다고 가장 짧은 것은 아니다]
$m(1, 2) = 3$에서 $1\,2\,1\,2$에는 겹글자가 없지만 가장 짧지 않습니다. 앞의 세 글자를 $2\,1\,2$로 바꾸면 $2\,1\,2\,2$가 되어 겹글자가 나타나고, 지우면 $2\,1$입니다. (2)에서 $\mathbf{i}$만이 아니라 $\mathbf{i} \sim \mathbf{l}$인 모든 $\mathbf{l}$을 보아야 하는 까닭입니다.
:::

## 확인 질문

:::check[$m(1, 2) = 4$에서 낱말 $1\,2\,1\,2\,1\,2$의 곱을 가장 짧은 낱말로 쓰면?]
$2\,1$입니다. 앞의 네 글자를 $2\,1\,2\,1$로 바꾸면 $2\,1\,2\,1\,1\,2$이고, $1\,1$을 지우면 $2\,1\,2\,2$, $2\,2$를 지우면 $2\,1$입니다. $x = s_1 s_2$로 쓰면 $x^4 = 1$이므로 $x^3 = x^{-1} = s_2 s_1$인 것과 맞습니다.
:::

:::check[(3)의 방법에서 확인할 낱말이 유한 개인 까닭은 무엇인가?]
길이가 늘어나는 일이 한 번도 없기 때문입니다. 처음 낱말의 길이가 $k$이면 도중에 나오는 낱말의 길이는 모두 $k$ 이하이고, 그런 낱말은 $n^0 + n^1 + \cdots + n^k$개뿐입니다.
:::
