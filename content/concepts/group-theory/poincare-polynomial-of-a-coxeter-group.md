---
title: 콕세터 군의 푸앵카레 다항식
title_en: The Poincaré Polynomial of a Coxeter Group
aliases: [푸앵카레 다항식, 길이 생성함수, 콕세터 군의 길이의 분포, 푸앵카레 급수, Poincaré polynomial, Poincare polynomial, length generating function, growth series of a finite Coxeter group]
kind: definition
field: group-theory
msc: ["20F55", "05A15"]
level: undergrad
summary: "유한 콕세터 군에서 길이가 k인 원소의 개수를 q의 k제곱의 계수로 삼은 다항식을 푸앵카레 다항식이라 한다. 이 다항식은 매개 부분군의 다항식과 가장 짧은 잉여류 대표의 다항식의 곱이고, 직곱에서는 곱이 되며, 계수가 앞뒤로 대칭이다."
requires: [set, polynomial-ring, evaluation-homomorphism, degree-of-a-polynomial, sum-over-a-finite-set-in-an-abelian-group, coxeter-matrix-and-coxeter-group, coxeter-system, length-and-positive-roots, reflections-and-strong-exchange, standard-parabolic-subgroup, minimal-coset-representatives, longest-element-of-a-coxeter-group, coxeter-graph, components-of-a-coxeter-group, reflection-root-system, simple-system-of-a-reflection-root-system, coxeter-presentation-of-a-finite-reflection-group, closed-chamber-is-a-fundamental-domain, orbit-lengths, direct-product-examples, bruhat-subword-property, symmetric-group-as-a-coxeter-group]
proof: full
sources:
  - ref: geck-malle-reflection-groups
    loc: "1.4절 Theorem 과 그 뒤, p.3"
    checked: original
    note: "출처는 쌍대불변식 대수의 차수마다의 차원으로 만든 다항식을 the Poincaré-polynomial of W 라 부른다. 이 항목은 원소의 길이로 정하고, 두 다항식이 같다는 것은 다루지 않는다."
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "9 Lemma 9.7, p.40; 11 The longest element, 11.2, p.50"
    checked: original
    note: "(3)과 (5)는 각각 출처의 두 곳에 있는 길이의 등식을 다항식으로 옮긴 것이다. 출처의 두 곳은 길이만 다룬다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.1절, Figure 2.1 뒤의 문단, p.14; 2.3절 Example 2.3.3, p.21; 2.7 Invariant Theory and Catalan Numbers, 첫 문단, p.35"
    checked: original
    note: "2.7 은 유한 콕세터 군의 다항식을 이 항목처럼 원소의 길이로 정하고 length generating polynomial 이라 부른다. 2.1절에는 원소가 12 개인 이면체군이 두 가지로 콕세터 군이 된다는 예가 있고, 반례 '군만으로 정해지는 다항식'이 이와 같은 현상을 다룬다. Example 2.3.3 은 A₃형에서 가장 긴 원소의 길이가 6 이라고 적는다. 예시 '$S_4$의 길이'의 군이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 증명의 단계와 예의 수(길이의 분포, 위수, 번갈은 합)를 다시 셈했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계는 [[coxeter-system|콕세터 계]], 길이 $\operatorname{len}$은 [[length-and-positive-roots|길이와 뒤집히는 양근]], 반사의 집합 $T$는 [[reflections-and-strong-exchange|콕세터 계의 반사와 강한 교환]], 가장 긴 원소 $w_0$은 [[longest-element-of-a-coxeter-group|콕세터 군의 가장 긴 원소]], $W_I$는 [[standard-parabolic-subgroup|표준 매개 부분군]], $W^I$는 [[minimal-coset-representatives|매개 부분군의 잉여류와 가장 짧은 대표]]의 것이다. 정수 계수 다항식의 환과 계수 $\operatorname{coef}_k$는 [[polynomial-ring|다항식환]], 대입한 값은 [[evaluation-homomorphism|대입 준동형]], 합은 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]의 것이고, 이 항목에서는 부정원을 $q$로 써서 환을 $\mathbb{Z}[q]$로 쓴다. $n$은 $0$ 이상인 정수이고 $(W; s_1, \dots, s_n)$은 크기가 $n$인 콕세터 행렬 $M$의 콕세터 계이며 **$W$는 유한군이다**.

**푸앵카레 다항식.** 부분집합 $X \subseteq W$에 대하여
$$
X(q) = \sum_{w \in X} q^{\operatorname{len}(w)} \in \mathbb{Z}[q]
$$
로 쓴다. $\operatorname{Pc}_W(q) = W(q)$를 콕세터 계 $(W; s_1, \dots, s_n)$의 **푸앵카레 다항식**(Poincaré polynomial)이라 한다. $\operatorname{coef}_k(X(q))$는 길이가 $k$인 $X$의 원소의 개수이다. $\operatorname{Pc}_W$는 군만이 아니라 생성원에도 달려 있다. $I \subseteq \{1, \dots, n\}$이면 $\operatorname{Pc}_{W_I}(q)$는 콕세터 계로 본 $W_I$의 푸앵카레 다항식이다.

다음이 성립한다. $I$, $K$는 $\{1, \dots, n\}$의 부분집합이다.

1. (계수와 값)
   - (i) $\operatorname{Pc}_W(q)$는 차수가 $\operatorname{len}(w_0) = |T|$인 모닉 다항식이고 상수항은 $1$, $q$의 계수는 $n$이다. $n = 0$이면 $\operatorname{Pc}_W(q) = 1$이다.
   - (ii) $\operatorname{Pc}_W(1) = |W|$이고, $n \ge 1$이면 $\operatorname{Pc}_W(-1) = 0$이다.
   - (iii) $\operatorname{Pc}_{W_I}(q) = W_I(q)$이다. 곧 $W_I$의 원소의 길이를 $W$에서 재어도 된다.
2. (번호와 상관없다) $(W'; s'_1, \dots, s'_n)$이 크기가 $n$인 콕세터 행렬 $M'$의 콕세터 계이고, $\{1, \dots, n\}$의 어떤 치환 $\rho$와 모든 $i$, $j$에서 $m'(i, j) = m(\rho(i), \rho(j))$이면, $W'$도 유한군이고 $\operatorname{Pc}_{W'}(q) = \operatorname{Pc}_W(q)$이다. 따라서 $n \ge 1$이면 $\operatorname{Pc}_W(q)$는 [[coxeter-graph|콕세터 그래프]]의 동형류로 정해진다.
3. (**매개 부분군으로 나누기**) $\operatorname{Pc}_W(q) = W^I(q)\operatorname{Pc}_{W_I}(q)$이다. $I \subseteq K$이면 $W^I(q) = W^K(q) \cdot (W^I \cap W_K)(q)$이다.
4. (**직곱**) $\{1, \dots, n\} = I \cup K$, $I \cap K = \emptyset$이고 모든 $i \in I$, $j \in K$에서 $m(i, j) = 2$이면 $\operatorname{Pc}_W(q) = \operatorname{Pc}_{W_I}(q)\operatorname{Pc}_{W_K}(q)$이다. $n \ge 1$이고 $W_{C_1}, \dots, W_{C_r}$이 $W$의 기약 성분이면 $\operatorname{Pc}_W(q) = \operatorname{Pc}_{W_{C_1}}(q) \cdots \operatorname{Pc}_{W_{C_r}}(q)$이다.
5. (**계수의 대칭**) $0 \le k \le \operatorname{len}(w_0)$이면 길이가 $k$인 원소의 개수와 길이가 $\operatorname{len}(w_0) - k$인 원소의 개수는 같다.
6. (궤도의 점으로 세기) $\Phi$가 유한차원 실내적공간 $E$ 안의 반사 근계이고 $(W; s_1, \dots, s_n)$이 $\Phi$의 단순계 $\Delta$에서 얻은 $W(\Phi)$의 콕세터 계라 하자. $x$가 닫힌 방 $\overline{C}_\Delta$의 점, $O$가 $x$의 궤도이고 $I = I(x)$이면
   $$
   W^I(q) = \sum_{y \in O} q^{\operatorname{N}(y)}
   $$
   이다. $\overline{C}_\Delta$와 $I(x)$는 [[closed-chamber-is-a-fundamental-domain|닫힌 방과 안정자]], $\operatorname{N}(y)$는 [[orbit-lengths|궤도의 점과 길이]]의 것이다.
:::

:::english
Let $(W;s_1,\dots,s_n)$, $n\ge0$, be a Coxeter system with Coxeter matrix $M$ and **$W$ finite**. Let $T$ be its set of reflections, $w_0$ its longest element, and write $q$ for the indeterminate of the polynomial ring $\mathbb Z[q]$. For $X\subseteq W$ put $X(q)=\sum_{w\in X}q^{\operatorname{len}(w)}$. The polynomial $\operatorname{Pc}_W(q)=W(q)$ is called the **Poincaré polynomial** of the Coxeter system. The coefficient of $q^k$ in $X(q)$ is the number of elements of length $k$ in $X$. The polynomial depends on the generators and not only on the group. For $I\subseteq\{1,\dots,n\}$, $\operatorname{Pc}_{W_I}(q)$ is the Poincaré polynomial of the Coxeter system $W_I$. Let $I,K\subseteq\{1,\dots,n\}$.

1. (i) $\operatorname{Pc}_W(q)$ is monic of degree $\operatorname{len}(w_0)=|T|$, with constant term $1$ and coefficient of $q$ equal to $n$; if $n=0$, then $\operatorname{Pc}_W(q)=1$. (ii) $\operatorname{Pc}_W(1)=|W|$, and $\operatorname{Pc}_W(-1)=0$ if $n\ge1$. (iii) $\operatorname{Pc}_{W_I}(q)=W_I(q)$, that is, lengths of elements of $W_I$ may be measured in $W$.
2. If $(W';s'_1,\dots,s'_n)$ is a Coxeter system with matrix $M'$ and there is a permutation $\rho$ with $m'(i,j)=m(\rho(i),\rho(j))$ for all $i,j$, then $W'$ is finite and $\operatorname{Pc}_{W'}(q)=\operatorname{Pc}_W(q)$. Hence for $n\ge1$ the polynomial is determined by the isomorphism class of the Coxeter graph.
3. (**Parabolic factorization**) $\operatorname{Pc}_W(q)=W^I(q)\operatorname{Pc}_{W_I}(q)$. If $I\subseteq K$, then $W^I(q)=W^K(q)\cdot(W^I\cap W_K)(q)$.
4. (**Direct products**) If $\{1,\dots,n\}=I\cup K$, $I\cap K=\emptyset$ and $m(i,j)=2$ for all $i\in I$, $j\in K$, then $\operatorname{Pc}_W(q)=\operatorname{Pc}_{W_I}(q)\operatorname{Pc}_{W_K}(q)$. If $n\ge1$ and $W_{C_1},\dots,W_{C_r}$ are the irreducible components of $W$, then $\operatorname{Pc}_W(q)=\operatorname{Pc}_{W_{C_1}}(q)\cdots\operatorname{Pc}_{W_{C_r}}(q)$.
5. (**Symmetry**) For $0\le k\le\operatorname{len}(w_0)$ the numbers of elements of length $k$ and of length $\operatorname{len}(w_0)-k$ are equal.
6. Let $\Phi$ be a reflection root system in a finite-dimensional real inner product space, and let $(W;s_1,\dots,s_n)$ be the Coxeter system of $W(\Phi)$ given by a simple system $\Delta$. If $x$ lies in the closed chamber $\overline C_\Delta$, $O$ is its orbit and $I=I(x)$, then $W^I(q)=\sum_{y\in O}q^{\operatorname N(y)}$, where $\operatorname N(y)$ is the number of positive roots $\beta$ with $\langle y,\beta\rangle<0$.
:::

## 직관

군의 위수는 원소가 몇 개인지만 알려 줍니다. 원소를 길이별로 나누어 세면 더 많은 것이 보입니다. $S_3$에는 길이가 $0, 1, 2, 3$인 원소가 차례로 $1, 2, 2, 1$개 있고, 이것을 다항식 $1 + 2q + 2q^2 + q^3$으로 적습니다. $q$에 $1$을 넣으면 다시 위수 $6$이 됩니다.

수열로 적지 않고 다항식으로 적는 까닭은 곱셈에 있습니다. 두 원소의 곱에서 길이가 더해지면 $q$의 거듭제곱은 곱해집니다. 그래서 $w = uv$로 나누는 방법이 하나뿐이고 길이가 더해지는 곳에서는 언제나 다항식이 곱으로 쪼개집니다. $1 + 2q + 2q^2 + q^3 = (1 + q)(1 + q + q^2)$에서 앞의 인수는 $W_{\{1\}}$, 뒤의 인수는 그 잉여류의 가장 짧은 대표에서 나옵니다. 위수의 등식 $6 = 2 \cdot 3$이 길이까지 기억하는 등식으로 바뀐 것입니다.

## 증명

:::idea
모두 길이를 보존하거나, 더하거나, 뒤집는 전단사에서 나옵니다. 합을 옮겨 적으면 됩니다.
:::

:::hint
$\operatorname{len}(uv) = \operatorname{len}(u) + \operatorname{len}(v)$이면 $q^{\operatorname{len}(uv)} = q^{\operatorname{len}(u)}q^{\operatorname{len}(v)}$입니다.
:::

:::hint
(1)의 (ii)의 뒤쪽은 (3)을 $I = \{1\}$에 쓰면 나옵니다.
:::

:::proof
$W$가 유한군이므로 $X \subseteq W$는 유한집합이고 $X(q)$가 정해진다. 길이가 $k$인 원소마다 $q^k$이 한 번씩 더해지므로 $\operatorname{coef}_k(X(q))$는 길이가 $k$인 $X$의 원소의 개수이다.

**(곱의 셈)** $X, Y, Z \subseteq W$이고 $(x, y)$를 $xy$로 보내는 함수 $X \times Y \to Z$가 전단사이며 언제나 $\operatorname{len}(xy) = \operatorname{len}(x) + \operatorname{len}(y)$이면
$$
\begin{aligned}
Z(q) &= \sum_{x \in X} \sum_{y \in Y} q^{\operatorname{len}(x)}q^{\operatorname{len}(y)} \\
&= X(q)\,Y(q)
\end{aligned}
$$
이다. 이것을 (가)라 하자.

**(3)** 매개 부분군의 잉여류와 가장 짧은 대표의 (2)에 의해 $(u, v)$를 $uv$로 보내는 함수 $W^I \times W_I \to W$는 전단사이고 길이가 더해진다. (가)에 의해 $\operatorname{Pc}_W(q) = W^I(q)\,W_I(q)$이고, 아래 (1)의 (iii)에 의해 $W_I(q) = \operatorname{Pc}_{W_I}(q)$이다. $I \subseteq K$이면 같은 항목의 (4)의 전단사 $W^K \times (W^I \cap W_K) \to W^I$에 (가)를 쓴다.

**(1)** (iii) 표준 매개 부분군의 (2)에 의해 콕세터 계 $W_I$에서 잰 길이는 $\operatorname{len}$과 같다.

(i) 모든 원소의 길이는 $\operatorname{len}(w_0) = |T|$ 이하이고 길이가 $\operatorname{len}(w_0)$인 원소는 $w_0$뿐이므로(콕세터 군의 가장 긴 원소의 (2)) $\operatorname{Pc}_W(q)$는 차수가 $\operatorname{len}(w_0)$인 [[degree-of-a-polynomial|모닉 다항식]]이다. 길이가 $0$인 원소는 $1$뿐이고, 길이가 $1$인 원소는 $s_1, \dots, s_n$이며(길이와 뒤집히는 양근의 (1)의 (i)) 이들은 서로 다르다(표준 매개 부분군의 (3)의 (i)에 의해 $i \ne j$이면 $s_i \notin W_{\{j\}}$이다). $n = 0$이면 $W = \{1\}$이다.

(ii) $1$을 대입하면 원소마다 $1$이 더해지므로 $\operatorname{Pc}_W(1) = |W|$이다. $n \ge 1$이면 $W_{\{1\}} = \{1, s_1\}$이므로 $\operatorname{Pc}_{W_{\{1\}}}(q) = 1 + q$이고, (3)과 대입 준동형의 (2)에 의해 $\operatorname{Pc}_W(-1) = W^{\{1\}}(-1) \cdot (1 - 1) = 0$이다.

**(2)** [[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]]의 (6)에 의해, 모든 $i$에서 $W(M')$의 $i$번째 표준 생성원을 $W(M)$의 $\rho(i)$번째 표준 생성원으로 보내는 동형사상이 있다. 콕세터 계의 정의에 의해 $W'$과 $W$는 생성원의 번호를 지키며 각각 $W(M')$, $W(M)$과 동형이므로, 모든 $i$에서 $\varphi(s'_i) = s_{\rho(i)}$인 동형사상 $\varphi : W' \to W$가 있다. $\varphi$는 낱말 $i_1 \cdots i_k$의 곱을 낱말 $\rho(i_1) \cdots \rho(i_k)$의 곱으로 보내고 $\varphi^{-1}$은 거꾸로 보내므로, $\varphi$는 길이를 보존하는 전단사이다. 따라서 두 다항식은 같다. $n \ge 1$이고 두 콕세터 그래프가 동형이면 콕세터 그래프의 (2)에 의해 이런 $\rho$가 있다.

**(4)** $n = 0$이면 세 다항식이 모두 $1$이다. $n \ge 1$이면 [[components-of-a-coxeter-group|콕세터 군의 기약 성분]]의 (1)에 의해 $(x, y)$를 $xy$로 보내는 함수 $W_I \times W_K \to W$는 전단사이고 길이가 더해진다. (가)와 (1)의 (iii)을 쓴다. 기약 성분에 대해서는 같은 항목의 (2)의 전단사에서 길이가 모두 더해지므로, (가)에서와 같이 합을 나누면 된다.

**(5)** 콕세터 군의 가장 긴 원소의 (3)에 의해 $\operatorname{len}(w_0w) = \operatorname{len}(w_0) - \operatorname{len}(w)$이다. $w$를 $w_0w$로 보내는 전단사 $W \to W$는 길이가 $k$인 원소를 길이가 $\operatorname{len}(w_0) - k$인 원소로 보내고, $w_0^2 = 1$이므로 자기 자신이 역함수이다.

**(6)** 궤도의 점과 길이의 (1)에 의해 $u$를 $u(x)$로 보내는 함수 $W^I \to O$는 전단사이고, (2)에 의해 $\operatorname{len}(u) = \operatorname{N}(u(x))$이다.
:::

## 예시와 반례

:::example[$S_4$의 길이]
[[symmetric-group-as-a-coxeter-group|대칭군의 콕세터 표시]]의 $S_4$에서 $I = \{1, 2\}$이면 $W_I$는 $s_1$과 $s_2$가 생성하고 $\operatorname{Pc}_{W_I}(q) = 1 + 2q + 2q^2 + q^3$입니다. $W^I$의 원소는 $24/6 = 4$개이고 $1$, $s_3$, $s_2s_3$, $s_1s_2s_3$이므로 $W^I(q) = 1 + q + q^2 + q^3$입니다. 곱하면
$$
\begin{aligned}
\operatorname{Pc}_W(q) = {}&1 + 3q + 5q^2 + 6q^3 \\
&+ 5q^4 + 3q^5 + q^6
\end{aligned}
$$
입니다. 계수는 역전의 수가 $0, 1, \dots, 6$인 순열의 개수입니다.
:::

:::example[생성원이 모두 가환이면]
$i \ne j$이면 언제나 $m(i, j) = 2$라 합시다. (4)를 되풀이하면 $\operatorname{Pc}_W(q) = (1 + q)^n$입니다. 길이가 $k$인 원소의 개수는 이항계수이고, 원소마다 어떤 글자를 쓰는지만 고르면 된다는 것과 맞습니다.
:::

:::counterexample[군만으로 정해지는 다항식]
같은 군이라도 생성원을 다르게 잡으면 다항식이 달라질 수 있습니다. 정육각형의 대칭의 군 $D_6$은 $m(1, 2) = 6$인 두 생성원으로 만들 수 있고, 반사가 여섯이므로 다항식의 차수는 $6$입니다. 그런데 $D_6$은 $D_3$과 위수가 $2$인 군의 직곱과도 동형입니다([[direct-product-examples|직곱의 예]]의 (5)). 그렇게 보고 생성원을 셋 잡으면 다항식은 $(1 + q)(1 + 2q + 2q^2 + q^3)$이고 차수가 $4$입니다.
:::

:::counterexample[한 원소 아래의 원소에서 대칭 찾기]
(5)의 대칭은 $W$ 전체의 것이고, $W$의 부분집합이 모두 그런 것은 아닙니다. $S_4$에서 $w = s_2s_1s_3s_2$ 아래의 원소 전체를 $X$라 하면 [[bruhat-subword-property|부분낱말]]을 세어 $X(q) = 1 + 3q + 5q^2 + 4q^3 + q^4$입니다. 계수 $1, 3, 5, 4, 1$은 거꾸로 읽으면 다른 수열입니다.
:::

## 확인 질문

:::check[$n \ge 1$이면 유한 콕세터 군에서 길이가 짝수인 원소와 홀수인 원소의 개수가 같은가?]
같습니다. $\operatorname{Pc}_W(-1)$은 길이가 짝수인 원소의 개수에서 홀수인 원소의 개수를 뺀 것이고, (1)의 (ii)에 의해 $0$입니다.
:::

:::check[$1 + 2q + 3q^2 + q^3$은 어떤 유한 콕세터 군의 푸앵카레 다항식인가?]
아닙니다. (5)에 의해 계수가 대칭이어야 하는데 $1, 2, 3, 1$은 그렇지 않습니다. $q$에 $-1$을 넣은 값이 $1 - 2 + 3 - 1 = 1$이어서 (1)의 (ii)에도 어긋납니다.
:::
