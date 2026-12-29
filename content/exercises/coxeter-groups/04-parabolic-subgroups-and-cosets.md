---
written_by: Claude
status: reviewed
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "9 Cosets of parabolic subgroups, Lemma 9.8, p.40–41 — 문제 '길이를 줄이는 생성원들이 만드는 부분군'과 같은 발상(I 의 모든 생성원이 길이를 줄이는 원소는 W_I 의 잉여류에서 가장 긴 원소이다). 출처는 유한한 W_I 를 가정하고, 이 문제는 그런 원소가 있으면 W_I 가 유한하다는 것까지 묻는다"
added: 2026-12-29
---

:::exercise[치환을 두 단계로 나누기]
$S_6$의 생성원 $s_i = (i\ \ i{+}1)$($1 \le i \le 5$)과 $I = \{1, 2, 4, 5\}$를 생각하자. $\sigma \in S_6$의 값은 차례로 $5, 2, 6, 3, 1, 4$이다.

1. $\sigma = uv$인 $u \in W^I$와 $v \in W_I$를 구하고, $v$를 생성원의 곱으로 써라. 세 원소의 길이를 구하여 길이가 더해지는 것을 확인하라.
2. 잉여류 $\sigma W_I$에서 길이가 가장 큰 원소의 값을 차례로 적고 그 길이를 구하라.
:::

:::solution
**1.** [[symmetric-group-as-a-coxeter-group|대칭군의 콕세터 표시]]의 (1)에 의해 길이는 역전의 수이고, $\operatorname{len}(us_i) > \operatorname{len}(u)$인 것은 정확히 $u(i) < u(i + 1)$일 때이다. 따라서 $u \in W^I$인 것은 정확히 $u(1) < u(2) < u(3)$이고 $u(4) < u(5) < u(6)$일 때이다.

$\sigma$의 처음 세 값 $5, 2, 6$과 나머지 세 값 $3, 1, 4$를 저마다 크기순으로 놓아, 값이 차례로 $2, 5, 6, 1, 3, 4$인 치환을 $u$라 하자. $u \in W^I$이다. $v = u^{-1}\sigma$의 값은 차례로 $2, 1, 3, 5, 4, 6$이므로
$$
v = (1\ 2)(4\ 5) = s_1 s_4 \in W_I
$$
이다. [[minimal-coset-representatives|매개 부분군의 잉여류와 가장 짧은 대표]]의 (2)에 의해 이런 쌍은 하나뿐이다.

역전을 앞자리마다 센다. $\sigma$에서는 $5$ 뒤에 작은 값이 넷($2, 3, 1, 4$), $2$ 뒤에 하나, $6$ 뒤에 셋, $3$ 뒤에 하나이므로 $\operatorname{len}(\sigma) = 9$이다. $u$에서는 $2$ 뒤에 하나, $5$ 뒤에 셋, $6$ 뒤에 셋이므로 $\operatorname{len}(u) = 7$이다. $\operatorname{len}(v) = 2$이고 $7 + 2 = 9$이다.

**2.** $\sigma W_I = uW_I$이다. $W_I$의 원소 $w_I = (1\ 3)(4\ 6)$은 값이 차례로 $3, 2, 1, 6, 5, 4$이고, $i \in I$에서 $w_I(i) > w_I(i + 1)$이므로 $\operatorname{len}(w_Is_i) < \operatorname{len}(w_I)$이다. $w_I$가 $W_I$에 속하는 것은 $(1\ 3) = s_1 s_2 s_1$, $(4\ 6) = s_4 s_5 s_4$이기 때문이다. $W_I$의 원소의 길이는 $W_I$에서 재어도 같으므로([[standard-parabolic-subgroup|표준 매개 부분군]]의 (2)), [[longest-element-of-a-coxeter-group|콕세터 군의 가장 긴 원소]]의 (2)에 의해 $w_I$는 콕세터 계 $W_I$의 가장 긴 원소이다. $w_I$의 역전은 $3 + 3 = 6$개이다.

같은 항목의 (5)의 (i)에 의해 $uw_I$가 구하는 원소이고 길이는 $7 + 6 = 13$이다. 값은 $u(3), u(2), u(1), u(6), u(5), u(4)$, 곧 $6, 5, 2, 4, 3, 1$이다.
:::

:::exercise[번호가 섞인 행렬의 위수와 가장 긴 원소]
$n = 5$이고 $m(1, 3) = 5$, $m(2, 4) = m(4, 5) = 3$이며 나머지 서로 다른 두 번호에서는 $m(i, j) = 2$인 콕세터 행렬 $M$의 콕세터 계를 $(W; s_1, \dots, s_5)$라 하자.

1. $\Gamma_M$의 연결 성분을 구하고, $|W|$와 반사의 개수를 구하라.
2. $W$의 가장 긴 원소 $w_0$을 생성원의 곱으로 쓰고, $w_0\alpha_i = -\alpha_{\tau(i)}$인 치환 $\tau$를 구하라.
:::

:::solution
**1.** $\Gamma_M$의 변은 표가 $5$인 $\{1, 3\}$과 표가 $3$인 $\{2, 4\}$, $\{4, 5\}$이다. 연결 성분은 $C_1 = \{1, 3\}$과 $C_2 = \{2, 4, 5\}$이다.

[[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]]의 (5)의 (iii)에 의해 $|W_{C_1}| = 10$이다. $M_{C_2}$는 $m(1, 2) = m(2, 3) = 3$, $m(1, 3) = 2$인 행렬이다. 그래서 [[symmetric-group-as-a-coxeter-group|대칭군의 콕세터 표시]]의 (2)에 의해 $s_2, s_4, s_5$를 차례로 $(1\ 2), (2\ 3), (3\ 4)$로 보내는 동형사상 $W_{C_2} \to S_4$가 있고 $|W_{C_2}| = 24$이다. [[components-of-a-coxeter-group|콕세터 군의 기약 성분]]의 (4)에 의해 $|W| = 10 \cdot 24 = 240$이다.

[[longest-element-of-a-coxeter-group|콕세터 군의 가장 긴 원소]]의 (2)에 의해 반사의 개수는 $\operatorname{len}(w_0)$이다. 콕세터 군의 기약 성분의 (2)에 의해 길이는 성분마다의 길이의 합이므로 $\operatorname{len}(w_0)$은 두 성분에서 가장 큰 길이의 합이다. $W_{C_1}$에서는 [[two-generators-in-the-geometric-representation|두 생성원이 생성하는 부분군과 기하 표현]]의 (3)에 의해 $5$, $W_{C_2}$에서는 대칭군의 콕세터 표시의 (4)에 의해 $6$이다. 반사는 $11$개이다.

**2.** $w_0 = w_1w_2$이고 $w_1$, $w_2$는 $W_{C_1}$, $W_{C_2}$의 가장 긴 원소이다. $w_1 = s_1 s_3 s_1 s_3 s_1$이다. $S_4$에서 값이 차례로 $4, 3, 2, 1$인 치환은 $(1\ 4)(2\ 3)$이고, 생성원 $(1\ 2), (2\ 3), (3\ 4)$를 $1, 2, 3$으로 쓸 때 낱말 $1\,2\,3\,1\,2\,1$의 곱이다. 실제로 $1\,2\,3$의 곱은 $(1\ 2\ 3\ 4)$, $1\,2\,1$의 곱은 $(1\ 3)$이고 $(1\ 2\ 3\ 4)(1\ 3) = (1\ 4)(2\ 3)$이다. 따라서 $w_2 = s_2 s_4 s_5 s_2 s_4 s_2$이고
$$
w_0 = s_1 s_3 s_1 s_3 s_1 \cdot s_2 s_4 s_5 s_2 s_4 s_2
$$
이다.

$\tau$는 $w_0s_iw_0 = s_{\tau(i)}$로 정해진다(콕세터 군의 가장 긴 원소의 (4)). $W_{C_1}$과 $W_{C_2}$의 원소는 서로 교환하므로 성분마다 보면 된다. 땋임 관계 $s_1 s_3 s_1 s_3 s_1 = s_3 s_1 s_3 s_1 s_3$에서 $w_1s_1 = s_1 s_3 s_1 s_3 = s_3w_1$이므로 $w_1s_1w_1 = s_3$이다. $S_4$에서 $(1\ 4)(2\ 3)$으로 켤레를 하면 $(1\ 2)$는 $(4\ 3)$, $(2\ 3)$은 $(3\ 2)$가 되므로 $w_2s_2w_2 = s_5$, $w_2s_4w_2 = s_4$이다. 따라서 $\tau$는 $1$과 $3$, $2$와 $5$를 맞바꾸고 $4$를 고정한다.
:::

:::exercise[정규부분군인 표준 매개 부분군]
$(W; s_1, \dots, s_n)$이 콕세터 행렬 $M$의 콕세터 계이고 $I \subseteq \{1, \dots, n\}$이라 하자. $W$는 무한군이어도 된다.

1. $W_I$가 $W$의 정규부분군인 것은 정확히, 모든 $i \in I$와 $I$에 속하지 않는 모든 $j$에서 $m(i, j) = 2$일 때임을 보여라.
2. $n \ge 1$이고 $M$이 기약이면 정규부분군인 $W_I$는 무엇인가?
:::

:::solution
**1.** *조건이 성립할 때.* $K = \{1, \dots, n\} - I$로 두자. $n = 0$이면 $W_I = W = \{1\}$이다. $n \ge 1$이면 [[components-of-a-coxeter-group|콕세터 군의 기약 성분]]의 (1)에 의해 $W$는 $W_I$와 $W_K$의 내부 직곱이고, $W$의 모든 원소는 $xy$($x \in W_I$, $y \in W_K$)이며 $W_K$의 원소는 $W_I$의 원소와 교환한다. $z \in W_I$이면
$$
(xy)z(xy)^{-1} = xzx^{-1} \in W_I
$$
이므로 $W_I$는 정규부분군이다.

*$W_I$가 정규부분군일 때.* $i \in I$, $j \notin I$이고 $m(i, j) \ne 2$라 하자. 그러면 $m(i, j)$는 $3$ 이상인 정수이거나 $\infty$이므로 [[geometric-representation-is-faithful|기하 표현은 충실하다]]의 (4)에 의해 $s_j s_i s_j = \operatorname{alt}_3(s_j, s_i)$의 길이는 $3$이고, 낱말 $j\,i\,j$는 가장 짧은 낱말이다. 따라서 $\operatorname{J}(s_j s_i s_j) = \{i, j\}$이고 이것은 $I$에 포함되지 않는다. [[standard-parabolic-subgroup|표준 매개 부분군]]의 (2)에 의해 $s_j s_i s_j^{-1} = s_j s_i s_j \notin W_I$이다. $s_i \in W_I$이므로 $W_I$가 정규부분군이라는 것에 어긋난다.

**2.** $I = \emptyset$과 $I = \{1, \dots, n\}$에 대한 $\{1\}$과 $W$뿐이다. 이 둘은 정규부분군이다. $I$가 공집합도 전체도 아니면 $I$와 $K$는 공집합이 아닌 서로소인 두 집합이다. $W_I$가 정규부분군이라면 1에 의해 모든 $i \in I$, $j \in K$에서 $m(i, j) = 2$인데, 이것은 [[coxeter-graph|콕세터 그래프]]의 (3)의 (ii)에 의해 $M$이 기약이라는 것에 어긋난다.
:::

:::exercise[길이의 평균]
$(W; s_1, \dots, s_n)$이 $W$가 유한군인 콕세터 계이고 $T$가 그 반사 전체의 집합이라 하자.

1. $t \in T$이면 $\operatorname{len}(wt) < \operatorname{len}(w)$인 $w \in W$는 정확히 $|W|/2$개임을 보여라.
2. $\displaystyle\sum_{w \in W} \operatorname{len}(w) = \frac{|W| \cdot |T|}{2}$임을 1로 보여라. 가장 긴 원소를 써서 다시 보여라.
3. $S_n$의 원소의 역전의 수의 평균은 얼마인가?
:::

:::solution
**1.** [[reflections-and-strong-exchange|콕세터 계의 반사와 강한 교환]]의 (1)에 의해 $t^2 = 1$이고 $\varepsilon(t) = -1$이다. $w$를 $wt$로 보내는 함수는 두 번 하면 항등함수이고, $\varepsilon(wt) \ne \varepsilon(w)$이므로 $\operatorname{len}(wt) \ne \operatorname{len}(w)$이다([[length-and-positive-roots|길이와 뒤집히는 양근]]의 (1)의 (iii)). 그러므로 $W$는 쌍 $\{w, wt\}$들로 나뉘고, 쌍마다 길이가 더 긴 쪽이 정확히 하나 있다. $\operatorname{len}(wt) < \operatorname{len}(w)$인 $w$는 바로 그 긴 쪽이므로 $|W|/2$개이다. $T$에 원소가 있으면 $|W|$는 짝수이다.

**2.** *1을 쓰는 방법.* $\operatorname{len}(wt) < \operatorname{len}(w)$인 쌍 $(w, t) \in W \times T$의 개수를 두 가지로 센다. $w$를 고정하면 콕세터 계의 반사와 강한 교환의 (4)에 의해 그런 $t$는 $\operatorname{len}(w)$개이므로 모두 $\sum_{w} \operatorname{len}(w)$개이다. $t$를 고정하면 1에 의해 $|W|/2$개이므로 모두 $|T| \cdot |W|/2$개이다.

*가장 긴 원소를 쓰는 방법.* $w$를 $w_0w$로 보내는 함수는 $W$에서 $W$로의 전단사이므로, [[longest-element-of-a-coxeter-group|콕세터 군의 가장 긴 원소]]의 (3)에 의해
$$
\begin{aligned}
2\sum_{w \in W} \operatorname{len}(w) &= \sum_{w \in W} \bigl(\operatorname{len}(w) \\
&\qquad + \operatorname{len}(w_0w)\bigr) \\
&= |W| \operatorname{len}(w_0)
\end{aligned}
$$
이고, 같은 항목의 (2)에 의해 $\operatorname{len}(w_0) = |T|$이다. $n = 0$이면 두 등식의 양쪽이 모두 $0$이다.

**3.** [[symmetric-group-as-a-coxeter-group|대칭군의 콕세터 표시]]의 (1)과 (3)에 의해 길이는 역전의 수이고 반사는 호환이다. 호환은 $n(n - 1)/2$개이므로 평균은 $\dfrac{|T|}{2} = \dfrac{n(n - 1)}{4}$이다.
:::

:::exercise[길이를 줄이는 생성원들이 만드는 부분군]
$(W; s_1, \dots, s_n)$이 콕세터 행렬 $M$의 콕세터 계라 하자. $W$는 무한군이어도 된다. $w \in W$에 대하여
$$
\begin{aligned}
D(w) = \{i :{} &1 \le i \le n, \\
&\operatorname{len}(ws_i) < \operatorname{len}(w)\}
\end{aligned}
$$
로 쓴다.

1. $I \subseteq D(w)$이면 $W_I$는 유한군이고, $W_I$의 가장 긴 원소를 $w_I$라 할 때 $w = uw_I$, $\operatorname{len}(w) = \operatorname{len}(u) + \operatorname{len}(w_I)$인 $u \in W^I$가 있음을 보여라.
2. $i, j \in D(w)$이고 $i \ne j$이면 $m(i, j)$는 유한하고, $w$의 가장 짧은 낱말 가운데 $i$와 $j$가 번갈아 나오는 $m(i, j)$개의 글자로 끝나는 것이 있음을 보여라.
3. $i \ne j$인 모든 $i$, $j$에서 $m(i, j) = \infty$이면 $w \ne 1$인 모든 $w$에서 $D(w)$의 원소가 정확히 하나임을 보여라.
:::

:::solution
**1.** [[minimal-coset-representatives|매개 부분군의 잉여류와 가장 짧은 대표]]의 (2)에 의해 $w = uv$, $u \in W^I$, $v \in W_I$로 쓸 수 있고 $\operatorname{len}(w) = \operatorname{len}(u) + \operatorname{len}(v)$이다. $i \in I$이면 $vs_i \in W_I$이므로 같은 (2)에 의해 $\operatorname{len}(ws_i) = \operatorname{len}(u) + \operatorname{len}(vs_i)$이다. $i \in D(w)$이므로 $\operatorname{len}(vs_i) < \operatorname{len}(v)$이다.

[[standard-parabolic-subgroup|표준 매개 부분군]]의 (1)과 (2)에 의해 $W_I$는 $s_i$($i \in I$)를 생성원으로 하는 콕세터 계이고 그 계에서 잰 길이는 $\operatorname{len}$과 같다. 그러므로 $v$는 이 콕세터 계에서 [[longest-element-of-a-coxeter-group|콕세터 군의 가장 긴 원소]]의 (1)의 (라)를 만족한다. 따라서 $W_I$는 유한군이고, 같은 항목의 (2)에 의해 $v = w_I$이다. $I = \emptyset$이면 $w_I = 1$, $u = w$이다.

**2.** 1을 $I = \{i, j\}$에 쓰면 $W_{\{i,j\}}$는 유한군이다. $m(i, j) = \infty$이면 [[two-generators-in-the-geometric-representation|두 생성원이 생성하는 부분군과 기하 표현]]의 (3)의 (iii)에 의해 이 군이 무한군이므로 $m = m(i, j)$는 유한하다. 같은 (3)의 (i)과 (iv)에 의해 이 군의 원소의 길이는 $m$ 이하이고 $\operatorname{alt}_m(s_i, s_j)$의 길이는 $m$이므로, 가장 긴 원소는 $w_I = \operatorname{alt}_m(s_i, s_j)$이다. 1에 의해 $u$의 가장 짧은 낱말 뒤에 $i\,j\,i \cdots$($m$개)를 붙인 낱말은 곱이 $w$이고 길이가 $\operatorname{len}(u) + m = \operatorname{len}(w)$이므로 $w$의 가장 짧은 낱말이다.

**3.** 2에 의해 $D(w)$의 원소는 많아야 하나이다. $w \ne 1$이면 $w$의 가장 짧은 낱말에 마지막 글자 $i$가 있고, 그 글자를 뺀 낱말의 곱이 $ws_i$이므로 $\operatorname{len}(ws_i) < \operatorname{len}(w)$이다. 곧 $i \in D(w)$이다.
:::

:::exercise[서로 켤레인 표준 매개 부분군]
$(W; s_1, \dots, s_n)$이 콕세터 행렬 $M$의 콕세터 계라 하자.

1. $W$가 유한군이고 $w_0$이 가장 긴 원소, $\tau$가 $w_0\alpha_i = -\alpha_{\tau(i)}$인 치환이면, 모든 $I \subseteq \{1, \dots, n\}$에서 $w_0W_Iw_0^{-1} = W_{\tau(I)}$임을 보여라. $\tau(I) = \{\tau(i) : i \in I\}$이다.
2. $S_4$의 생성원 $s_i = (i\ \ i{+}1)$에서 $W_{\{1,2\}}$와 $W_{\{2,3\}}$은 켤레임을 보여라. 두 부분군은 저마다 어떤 치환으로 이루어지는가?
3. $n = 2$이고 $m(1, 2) = 4$이면 $W_{\{1\}}$과 $W_{\{2\}}$는 동형이지만 $W$에서 켤레가 아님을 보여라.
:::

:::solution
**1.** [[longest-element-of-a-coxeter-group|콕세터 군의 가장 긴 원소]]의 (2)와 (4)에 의해 $w_0^{-1} = w_0$이고 $w_0s_iw_0^{-1} = s_{\tau(i)}$이다. [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (9)에 의해
$$
\begin{aligned}
w_0W_Iw_0^{-1} &= \langle \{w_0s_iw_0^{-1} : i \in I\} \rangle \\
&= \langle \{s_{\tau(i)} : i \in I\} \rangle \\
&= W_{\tau(I)}
\end{aligned}
$$
이다.

**2.** [[symmetric-group-as-a-coxeter-group|대칭군의 콕세터 표시]]의 (4)에 의해 $w_0$은 $k$를 $5 - k$로 보내는 치환이다. $w_0s_iw_0^{-1}$은 $5 - i$와 $4 - i$를 바꾸는 호환 $s_{4-i}$이므로 $\tau(i) = 4 - i$이고 $\tau(\{1, 2\}) = \{2, 3\}$이다. 1에 의해 두 부분군은 $w_0$으로 켤레이다.

$W_{\{1,2\}}$의 생성원은 $4$를 고정하고, $W_{\{2,3\}}$의 생성원은 $1$을 고정한다. 두 군은 저마다 $m(1, 2) = 3$인 콕세터 계이므로([[standard-parabolic-subgroup|표준 매개 부분군]]의 (1)) 원소가 $6$개이고, 네 수 가운데 정해진 하나를 고정하는 치환도 $3! = 6$개이다. 따라서 $W_{\{1,2\}}$는 $4$를 고정하는 치환 전체이고 $W_{\{2,3\}}$은 $1$을 고정하는 치환 전체이다.

**3.** $W_{\{1\}} = \{1, s_1\}$과 $W_{\{2\}} = \{1, s_2\}$는 원소가 둘인 군이므로 동형이다. $g_1 = -1$, $g_2 = 1$은 $g_1^2 = g_2^2 = 1$이고 $(g_1 g_2)^4 = 1$이므로 [[coxeter-system|콕세터 계]]의 (2)에 의해 $\chi(s_1) = -1$, $\chi(s_2) = 1$인 준동형 $\chi : W \to \{1, -1\}$이 있다. $wW_{\{1\}}w^{-1} = W_{\{2\}}$인 $w \in W$가 있으면 $ws_1w^{-1}$은 $W_{\{2\}}$의 항등원이 아닌 원소이므로 $s_2$이다. 그런데 $\{1, -1\}$은 아벨군이므로 $\chi(ws_1w^{-1}) = \chi(s_1) = -1$이고 $\chi(s_2) = 1$이다. 모순이다.
:::

:::exercise[기약인 콕세터 계의 중심]
$(W; s_1, \dots, s_n)$이 크기가 $n \ge 1$인 콕세터 행렬 $M$의 콕세터 계라 하자. $Z(W)$는 $W$의 중심이다.

1. $z \in Z(W)$이면 모든 $i$에서 $z\alpha_i$는 $\alpha_i$이거나 $-\alpha_i$임을 보여라.
2. $M$이 기약이면 $W$가 무한군일 때 $Z(W) = \{1\}$이고, 유한군일 때 $Z(W) \subseteq \{1, w_0\}$임을 보여라. $w_0$은 가장 긴 원소이다.
3. $M$이 기약이고 $W$가 유한군이라 하자. $Z(W) = \{1, w_0\}$인 것은 정확히 $w_0\alpha_i = -\alpha_{\tau(i)}$인 치환 $\tau$가 항등치환일 때임을 보여라. $n = 2$이고 $3 \le m(1, 2) < \infty$일 때 $Z(W)$를 구하라.
4. 2에서 기약이라는 가정을 뺄 수 없음을 보여라.
:::

:::solution
**1.** $\beta = z\alpha_i$는 근이고 [[root-system-of-a-coxeter-group|콕세터 군의 근]]의 (5)에 의해 $s_\beta = zs_iz^{-1} = s_i = s_{\alpha_i}$이다. $\beta$와 $-\beta$ 가운데 양근인 것을 $\beta'$이라 하면 $s_{\beta'} = s_\beta = s_{\alpha_i}$이다. [[reflections-and-strong-exchange|콕세터 계의 반사와 강한 교환]]의 (1)에 의해 양근은 그 반사로 정해지므로 $\beta' = \alpha_i$이다. 따라서 $z\alpha_i$는 $\alpha_i$이거나 $-\alpha_i$이다.

**2.** $z \in Z(W)$이고 1에 의해 $z\alpha_i = \varepsilon_i\alpha_i$, $\varepsilon_i \in \{1, -1\}$이라 하자. $\{i, j\}$가 $\Gamma_M$의 변이면 $m(i, j) \ne 2$이므로 $B(\alpha_i, \alpha_j) \ne 0$이다([[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]]의 (1)). 같은 항목의 (4)에 의해
$$
\begin{aligned}
B(\alpha_i, \alpha_j) &= B(z\alpha_i, z\alpha_j) \\
&= \varepsilon_i\varepsilon_jB(\alpha_i, \alpha_j)
\end{aligned}
$$
이므로 $\varepsilon_i\varepsilon_j = 1$, 곧 $\varepsilon_i = \varepsilon_j$이다. $\Gamma_M$이 연결 그래프이므로 변을 따라가면 $\varepsilon_i$는 모두 같다.

모두 $1$이면 [[geometric-representation-is-faithful|기하 표현은 충실하다]]의 (1)에 의해 $z = 1$이다. 모두 $-1$이면 모든 $i$에서 $z\alpha_i$가 음근이므로 $\operatorname{len}(zs_i) < \operatorname{len}(z)$이다([[length-and-positive-roots|길이와 뒤집히는 양근]]의 (2)). [[longest-element-of-a-coxeter-group|콕세터 군의 가장 긴 원소]]의 (1)과 (2)에 의해 $W$는 유한군이고 $z = w_0$이다. 그러므로 $W$가 무한군이면 $Z(W) = \{1\}$이고, 유한군이면 $Z(W) \subseteq \{1, w_0\}$이다.

**3.** $n \ge 1$이므로 $\operatorname{len}(w_0) = |\Phi^+| \ge 1$이고 $w_0 \ne 1$이다. $1 \in Z(W)$이므로 2에 의해 $Z(W) = \{1, w_0\}$인 것은 정확히 $w_0 \in Z(W)$일 때이다. $W$는 $s_1, \dots, s_n$으로 생성되므로 이것은 정확히 모든 $i$에서 $w_0s_iw_0^{-1} = s_i$일 때이다. 콕세터 군의 가장 긴 원소의 (2)와 (4)에 의해 $w_0^{-1} = w_0$이고 $w_0s_iw_0 = s_{\tau(i)}$이며 생성원은 서로 다르므로, 이것은 정확히 $\tau$가 항등치환일 때이다.

$n = 2$이고 $m = m(1, 2)$가 $3$ 이상인 정수이면 $M$은 기약이다. $w_0$은 길이가 가장 큰 원소이므로 [[two-generators-in-the-geometric-representation|두 생성원이 생성하는 부분군과 기하 표현]]의 (3)에 의해 $w_0 = \operatorname{alt}_m(s_1, s_2) = \operatorname{alt}_m(s_2, s_1)$이다. $m$이 짝수이면 $\operatorname{alt}_m(s_1, s_2)$는 $s_2$로 끝나고 $\operatorname{alt}_m(s_2, s_1)$은 $s_2$로 시작하므로, 앞의 것에 $s_2$를 오른쪽에서 곱한 것과 뒤의 것에 $s_2$를 왼쪽에서 곱한 것은 모두 $\operatorname{alt}_{m-1}(s_1, s_2)$이다. 곧 $w_0s_2 = s_2w_0$이다. 두 생성원의 자리를 바꾸면 $w_0s_1 = s_1w_0$도 얻는다. $\tau$는 항등치환이고 $Z(W) = \{1, w_0\}$이다. $m$이 홀수이면 $\operatorname{alt}_m(s_1, s_2)$는 $s_1$로 끝나고 $\operatorname{alt}_m(s_2, s_1)$은 $s_2$로 시작하므로 같은 까닭으로 $w_0s_1 = \operatorname{alt}_{m-1}(s_1, s_2) = s_2w_0$이다. $\tau(1) = 2$이므로 $Z(W) = \{1\}$이다.

**4.** $n = 2$이고 $m(1, 2) = 2$이면 $M$은 기약이 아니고, $W$는 원소가 $4$개인 아벨군이므로([[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]]의 (5)의 (iii)) $Z(W) = W$이다. $\{1, w_0\}$보다 크다.
:::
