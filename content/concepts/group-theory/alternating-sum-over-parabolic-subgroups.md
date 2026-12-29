---
title: 매개 부분군의 번갈은 합
title_en: The Alternating Sum over Parabolic Subgroups
aliases: [매개 부분군의 교대합, 푸앵카레 다항식의 교대합, 푸앵카레 다항식의 점화식, 매개 부분군과 위수의 관계, alternating sum formula, alternating sum of Poincaré polynomials]
kind: theorem
field: group-theory
msc: ["20F55", "05A15"]
level: undergrad
summary: "유한 콕세터 군에서 매개 부분군의 가장 짧은 잉여류 대표의 다항식을 생성원의 개수에 따라 부호를 번갈아 더하면 q의 거듭제곱 하나만 남는다. 그래서 전체와 다른 매개 부분군들의 푸앵카레 다항식과 가장 긴 원소의 길이를 알면 군의 푸앵카레 다항식과 위수가 정해진다."
requires: [set, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, integral-domain, field-of-fractions, sum-over-a-finite-set-in-an-abelian-group, binomial-coefficient-identities, coxeter-system, length-and-positive-roots, standard-parabolic-subgroup, minimal-coset-representatives, longest-element-of-a-coxeter-group, infinite-coxeter-group-examples, symmetric-group-as-a-coxeter-group, poincare-polynomial-of-a-coxeter-group]
proof: full
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "9 Lemma 9.7, p.40"
    checked: original
    note: "출처에서 견준 것은 잉여류마다 가장 짧은 원소가 있고 길이가 더해진다는 것이다. 이 항목은 그 대표를 매개 부분군마다 모아 부호를 붙여 더한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 증명의 단계와 예의 수(길이의 분포, 위수, 번갈은 합)를 다시 셈했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계는 [[coxeter-system|콕세터 계]], 길이 $\operatorname{len}$은 [[length-and-positive-roots|길이와 뒤집히는 양근]], 가장 긴 원소 $w_0$은 [[longest-element-of-a-coxeter-group|콕세터 군의 가장 긴 원소]], $W_I$는 [[standard-parabolic-subgroup|표준 매개 부분군]], $W^I$는 [[minimal-coset-representatives|매개 부분군의 잉여류와 가장 짧은 대표]], $W^I(q)$, $\operatorname{Pc}_W(q)$와 $\mathbb{Z}[q]$는 [[poincare-polynomial-of-a-coxeter-group|콕세터 군의 푸앵카레 다항식]]의 것이다. $n$은 $0$ 이상인 정수이고 $(W; s_1, \dots, s_n)$은 크기가 $n$인 콕세터 행렬의 콕세터 계이며 $W$는 유한군이다. $S = \{1, \dots, n\}$으로 쓰고, 아래의 합에서 $I$는 $S$의 부분집합이다. $\mathbb{Z}[q]$는 정역이므로 [[field-of-fractions|분수체]]를 갖고, $\mathbb{Z}[q]$의 원소를 분수체의 원소로도 본다. 상수항이 $1$이므로 $\operatorname{Pc}_{W_I}(q) \ne 0$이다.

다음이 성립한다.

1. (**번갈은 합**) $\mathbb{Z}[q]$에서
   $$
   \sum_{I \subseteq S} (-1)^{|I|}\, W^I(q) = q^{\operatorname{len}(w_0)}
   $$
   이다.
2. (**작은 매개 부분군으로 쓰기**) $\mathbb{Z}[q]$의 분수체에서
   $$
   \begin{aligned}
   &\operatorname{Pc}_W(q) \sum_{I \subseteq S,\, I \ne S} \frac{(-1)^{|I|}}{\operatorname{Pc}_{W_I}(q)} \\
   &\quad = q^{\operatorname{len}(w_0)} - (-1)^n
   \end{aligned}
   $$
   이다.
3. (**다항식이 정해진다**) $n \ge 1$이면 (2)의 양변은 $0$이 아니고
   $$
   \begin{aligned}
   &\operatorname{Pc}_W(q) = \bigl(q^{\operatorname{len}(w_0)} - (-1)^n\bigr) \\
   &\quad \cdot \Bigl(\sum_{I \subseteq S,\, I \ne S} \frac{(-1)^{|I|}}{\operatorname{Pc}_{W_I}(q)}\Bigr)^{-1}
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{Pc}_W(q)$와 $|W|$는 $\operatorname{len}(w_0)$과, $S$와 다른 모든 $I$의 $\operatorname{Pc}_{W_I}(q)$로 정해진다.
4. (위수의 관계) 유리수의 등식
   $$
   \sum_{I \subseteq S} \frac{(-1)^{|I|}}{|W_I|} = \frac{1}{|W|}
   $$
   이 성립한다. 따라서 $n$이 홀수이면 $S$와 다른 $I$에 대한 합은 $\frac{2}{|W|}$이고, $n$이 짝수이면 $0$이다.
:::

:::english
Let $(W;s_1,\dots,s_n)$, $n\ge0$, be a Coxeter system with $W$ finite and longest element $w_0$. Put $S=\{1,\dots,n\}$; in the sums below $I$ runs over subsets of $S$. The ring $\mathbb Z[q]$ is an integral domain, and its elements are also regarded as elements of its field of fractions. Since the constant term of $\operatorname{Pc}_{W_I}(q)$ is $1$, $\operatorname{Pc}_{W_I}(q)\ne0$. The following hold.

1. (**Alternating sum**) In $\mathbb Z[q]$, $\sum_{I\subseteq S}(-1)^{|I|}W^I(q)=q^{\operatorname{len}(w_0)}$.
2. In the field of fractions of $\mathbb Z[q]$, $\operatorname{Pc}_W(q)\sum_{I\subseteq S,\,I\ne S}\frac{(-1)^{|I|}}{\operatorname{Pc}_{W_I}(q)}=q^{\operatorname{len}(w_0)}-(-1)^n$.
3. If $n\ge1$, both sides of (2) are nonzero and $\operatorname{Pc}_W(q)=\bigl(q^{\operatorname{len}(w_0)}-(-1)^n\bigr)\bigl(\sum_{I\ne S}\frac{(-1)^{|I|}}{\operatorname{Pc}_{W_I}(q)}\bigr)^{-1}$. Hence $\operatorname{Pc}_W(q)$ and $|W|$ are determined by $\operatorname{len}(w_0)$ and the polynomials $\operatorname{Pc}_{W_I}(q)$ with $I\ne S$.
4. In the rational numbers, $\sum_{I\subseteq S}\frac{(-1)^{|I|}}{|W_I|}=\frac1{|W|}$. Hence the sum over $I\ne S$ equals $\frac2{|W|}$ if $n$ is odd and $0$ if $n$ is even.
:::

## 직관

원소 $w$마다, 오른쪽에 $s_i$를 곱하면 짧아지는 $i$가 몇 개 있습니다. $w$가 $W^I$에 속한다는 것은 이런 $i$가 $I$에 하나도 없다는 말입니다. 그러므로 $w$는 짧아지지 않는 자리들로 만든 부분집합 $I$마다 한 번씩 셉니다. 부호를 번갈아 붙이면 짧아지지 않는 자리가 하나라도 있는 원소는 상쇄되어 사라집니다. 남는 것은 어느 $s_i$를 곱해도 짧아지는 원소, 곧 가장 긴 원소 하나입니다.

이 등식은 작은 것에서 큰 것을 알아내는 도구입니다. 그래프에서 점을 하나 이상 지운 것들의 다항식을 이미 안다면, 전체의 다항식은 거울의 수 하나만 더 알면 나눗셈으로 나옵니다. 군의 원소를 하나도 늘어놓지 않고 위수를 얻는 셈입니다.

## 증명

:::idea
합의 순서를 바꾸어 원소 $w$마다 $w \in W^I$인 $I$의 부호를 더합니다. 공집합이 아닌 집합의 부분집합에 부호를 번갈아 붙여 더하면 $0$입니다.
:::

:::hint
$K(w) = \{i \in S : \operatorname{len}(ws_i) > \operatorname{len}(w)\}$로 두면 $w \in W^I$인 것은 $I \subseteq K(w)$일 때입니다.
:::

:::hint
(2)는 (1)에 $W^I(q) = \operatorname{Pc}_W(q)/\operatorname{Pc}_{W_I}(q)$를 넣고 $I = S$인 항을 옮긴 것입니다.
:::

:::proof
$\mathbb{Z}$가 정역이므로 $\mathbb{Z}[q]$도 정역이다([[degree-of-a-polynomial|다항식의 차수]]의 (6)). $\operatorname{Pc}_{W_I}(q)$의 상수항이 $1$이라는 것은 콕세터 군의 푸앵카레 다항식의 (1)의 (i)을 $W_I$에 쓴 것이다.

**(1)** $w \in W$마다 $K(w) = \{i \in S : \operatorname{len}(ws_i) > \operatorname{len}(w)\}$로 두자. $W^I$의 정의에 의해 $w \in W^I$인 것은 정확히 $I \subseteq K(w)$일 때이다. 따라서
$$
\begin{aligned}
&\sum_{I \subseteq S} (-1)^{|I|}\, W^I(q) \\
&\quad = \sum_{w \in W} \Bigl(\sum_{I \subseteq K(w)} (-1)^{|I|}\Bigr) q^{\operatorname{len}(w)}
\end{aligned}
$$
이다. 안쪽의 합은 $K(w) \ne \emptyset$이면 $0$, $K(w) = \emptyset$이면 $1$이다([[binomial-coefficient-identities|이항계수의 항등식]]의 (6)). $\operatorname{len}(ws_i)$는 $\operatorname{len}(w)$와 같지 않으므로 $K(w) = \emptyset$인 것은 모든 $i$에서 $\operatorname{len}(ws_i) < \operatorname{len}(w)$인 것이고, 콕세터 군의 가장 긴 원소의 (2)에 의해 그런 $w$는 $w_0$뿐이다. 그러므로 합은 $q^{\operatorname{len}(w_0)}$이다.

**(2)** 콕세터 군의 푸앵카레 다항식의 (3)에 의해 $W^I(q)\operatorname{Pc}_{W_I}(q) = \operatorname{Pc}_W(q)$이고 $\operatorname{Pc}_{W_I}(q) \ne 0$이므로, 분수체에서 $W^I(q) = \operatorname{Pc}_W(q)/\operatorname{Pc}_{W_I}(q)$이다. 특히 $W_S = W$이므로 $W^S(q) = 1$이다. (1)에서 $I = S$인 항 $(-1)^n$을 오른쪽으로 옮기면 (2)이다.

**(3)** $n \ge 1$이면 $\operatorname{len}(s_1) = 1$이므로 $\operatorname{len}(w_0) \ge 1$이고, $q^{\operatorname{len}(w_0)} - (-1)^n$은 상수항이 $0$이 아닌 다항식이다. 따라서 (2)의 양변은 $0$이 아니고, 왼쪽의 합도 $0$이 아니다. 그 합으로 양변을 나누면 등식을 얻는다. 오른쪽에는 $\operatorname{len}(w_0)$과 $I \ne S$인 $\operatorname{Pc}_{W_I}(q)$만 나오고, $|W| = \operatorname{Pc}_W(1)$이다(콕세터 군의 푸앵카레 다항식의 (1)의 (ii)).

**(4)** (1)의 양변에 $q = 1$을 대입하면([[evaluation-homomorphism|대입 준동형]]의 (2)) $\sum_{I \subseteq S} (-1)^{|I|}|W^I| = 1$이다. 매개 부분군의 잉여류와 가장 짧은 대표의 (3)에 의해 $|W^I| = |W|/|W_I|$이므로 양변을 $|W|$로 나누면 된다. $I = S$인 항은 $(-1)^n/|W|$이므로, 나머지의 합은 $\bigl(1 - (-1)^n\bigr)/|W|$이다.
:::

## 예시와 반례

:::example[생성원이 둘일 때]
$n = 2$이고 $m = m(1, 2)$가 유한하다고 합시다. $I \ne S$인 것은 $\emptyset$, $\{1\}$, $\{2\}$이고 다항식은 $1$, $1 + q$, $1 + q$입니다. 그러므로 (2)의 합은
$$
1 - \frac{2}{1 + q} = \frac{q - 1}{q + 1}
$$
입니다. 거울은 $m$장이므로 $\operatorname{len}(w_0) = m$이고, (3)에 의해
$$
\begin{aligned}
\operatorname{Pc}_W(q) &= \frac{(q^m - 1)(q + 1)}{q - 1} \\
&= (1 + q) \\
&\quad \cdot (1 + q + \cdots + q^{m-1})
\end{aligned}
$$
입니다. $q = 1$을 넣으면 위수 $2m$이 나옵니다.
:::

:::example[위수만으로 검산하기]
[[symmetric-group-as-a-coxeter-group|대칭군의 콕세터 표시]]의 $S_4$는 생성원이 셋입니다. $I \ne S$인 매개 부분군의 위수는 $\emptyset$에서 $1$, 원소 하나인 $I$에서 $2, 2, 2$, 원소 둘인 $I$에서 $6, 4, 6$입니다. $n = 3$은 홀수이고
$$
1 - \frac{3}{2} + \frac{1}{6} + \frac{1}{4} + \frac{1}{6} = \frac{1}{12} = \frac{2}{24}
$$
이므로 (4)와 맞습니다.
:::

:::counterexample[위수만으로 위수 구하기]
$n$이 짝수이면 (4)로 $|W|$를 알아낼 수 없습니다. $n = 2$이면 $I \ne S$인 합은 $1 - \tfrac{1}{2} - \tfrac{1}{2} = 0$이고, $m(1, 2)$가 무엇이든 똑같습니다. $|W| = 2m$은 이 합에 드러나지 않습니다. (3)에서도 $\operatorname{len}(w_0)$을 알아야 다항식이 정해집니다.
:::

:::counterexample[무한군에서의 합]
$W$가 무한군이면 (4)의 등식을 그대로 쓸 수 없습니다. $m(1, 2) = m(1, 3) = m(2, 3) = 3$이면 $W$는 무한군이지만([[infinite-coxeter-group-examples|무한한 콕세터 군의 예]]의 (3)) $I \ne S$인 $W_I$는 모두 유한합니다. $n = 3$이 홀수인데도 합은 $1 - \tfrac{3}{2} + \tfrac{3}{6} = 0$입니다. $0$은 어떤 자연수 $k$에 대해서도 $\tfrac{2}{k}$가 아닙니다.
:::

## 확인 질문

:::check[$n = 1$일 때 (1)의 왼쪽을 직접 계산하면?]
$W = \{1, s_1\}$이고 $W^\emptyset = W$, $W^{\{1\}} = \{1\}$입니다. 따라서 왼쪽은 $(1 + q) - 1 = q$이고, $w_0 = s_1$의 길이가 $1$이므로 맞습니다.
:::

:::check[유한 콕세터 군에서 생성원이 셋이고 $m(1, 2) = 3$, $m(2, 3) = 4$, $m(1, 3) = 2$이면 위수는?]
$48$입니다. $I \ne S$인 $W_I$의 위수는 $1$, 원소 하나일 때 $2$, 원소 둘일 때 $6, 8, 4$입니다. 합은 $1 - \tfrac{3}{2} + \tfrac{1}{6} + \tfrac{1}{8} + \tfrac{1}{4} = \tfrac{1}{24}$이고 $n = 3$이 홀수이므로 $\tfrac{2}{|W|} = \tfrac{1}{24}$입니다.
:::
