---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[기약이면 다섯 이상에서는 결정학적이다]
$(W; s_1, \dots, s_n)$이 크기가 $n$인 콕세터 행렬 $M$의 콕세터 계이고 $W$가 유한군이라 하자.

1. $M$이 기약이고 $n \ge 5$이면, $i \ne j$인 모든 $i$, $j$에서 $m(i, j) \in \{2, 3, 4\}$임을 보여라.
2. 1에서 $n \ge 5$를 $n \ge 4$로 바꾸면 틀림을 보여라.
3. 1에서 "기약"을 빼면 틀림을 $n = 5$인 예로 보이고, 그 예의 위수를 구하라.
:::

:::solution
**1.** [[classification-of-finite-coxeter-groups|유한 콕세터 군의 분류]]의 (2)에 의해 $M$은 목록의 그래프 가운데 하나의 형이다. 목록에서 꼭짓점이 $5$개 이상인 것은 $\mathrm{A}_n$, $\mathrm{B}_n$, $\mathrm{D}_n$($n \ge 5$)과 $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$뿐이고, 이 그래프의 변의 표는 $3$이나 $4$이다. 변이 아닌 쌍에서는 $m(i, j) = 2$이다.

**2.** $\mathrm{H}_4$형 콕세터 계는 $n = 4$이고 기약이며, 유한 콕세터 군의 분류의 (2)에 의해 군이 유한하다. 그런데 $m(1, 2) = 5$이다.

**3.** 연결 성분이 $\mathrm{A}_3$형 하나와 $\mathrm{I}_2(5)$형 하나인 콕세터 계를 잡는다. $m(1, 2) = m(2, 3) = 3$, $m(4, 5) = 5$이고 나머지가 $2$인 행렬이다. $n = 5$이고, 유한 콕세터 군의 분류의 (2)에 의해 $W$는 유한군이지만 $m(4, 5) = 5$이다. [[components-of-a-coxeter-group|콕세터 군의 기약 성분]]의 (4)와 [[poincare-polynomials-of-the-classical-types|고전형의 푸앵카레 다항식]]의 (5)에 의해 위수는 $4! \cdot (2 \cdot 5) = 240$이다.
:::

:::exercise[위수가 24 인 유한 콕세터 군]
1. 군의 위수가 $24$인 콕세터 계의 형을 모두 구하라.
2. 1의 군들은 동형인 것끼리 묶으면 몇 가지인가?
3. $\mathbb{R}^3$ 위의 유한 반사군 가운데 위수가 $24$인 것은, 직교사상으로 옮겨 같아지는 것끼리 묶으면 몇 가지인가?
:::

:::solution
**1.** [[components-of-a-coxeter-group|콕세터 군의 기약 성분]]의 (4)에 의해 위수는 기약 성분의 위수의 곱이고, [[classification-of-finite-coxeter-groups|유한 콕세터 군의 분류]]의 (2)에 의해 기약 성분은 목록의 형이다. [[poincare-polynomials-of-the-classical-types|고전형의 푸앵카레 다항식]]의 (5)와 [[orders-of-finite-coxeter-groups|유한 콕세터 군의 위수]]의 (1)에 의해 목록의 형의 위수 가운데 $24$ 이하인 것은 다음뿐이다.

| 형 | 위수 |
|---|---|
| $\mathrm{A}_1$, $\mathrm{A}_2$, $\mathrm{A}_3$ | $2$, $6$, $24$ |
| $\mathrm{B}_2$ | $8$ |
| $\mathrm{I}_2(m)$, $5 \le m \le 12$ | $2m$ |

$\mathrm{A}_n$($n \ge 4$)은 $120$ 이상, $\mathrm{B}_n$($n \ge 3$)은 $48$ 이상, $\mathrm{D}_n$은 $192$ 이상, 나머지는 $120$ 이상이기 때문이다. $24$의 약수는 이 가운데 $2$, $6$, $8$, $24$와 $\mathrm{I}_2(6)$의 $12$, $\mathrm{I}_2(12)$의 $24$이다. $m = 5, 7, 8, 9, 10, 11$이면 $2m$은 $24$의 약수가 아니다.

곱이 $24$가 되는 방법을 가장 큰 인수로 나누어 찾자. 위수는 모두 짝수이다.

- $24$: $\mathrm{A}_3$, $\mathrm{I}_2(12)$
- $12 \cdot 2$: $\mathrm{A}_1 \times \mathrm{I}_2(6)$
- $8$: 나머지의 곱이 $3$이어야 하는데 홀수이므로 없다.
- $6$: 나머지의 곱이 $4$이므로 $2 \cdot 2$이고 $\mathrm{A}_1 \times \mathrm{A}_1 \times \mathrm{A}_2$
- $2$: $2$의 거듭제곱은 $24$가 아니므로 없다.

형은 네 가지이다.

**2.** $\mathrm{A}_3$형의 군은 $S_4$와 동형이다([[symmetric-group-as-a-coxeter-group|대칭군의 콕세터 표시]]의 (2)). [[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]]의 (5)에 의해 $\mathrm{I}_2(12)$형의 군은 $D_{12}$, $\mathrm{I}_2(6)$형은 $D_6$, $\mathrm{A}_2$형은 $D_3$, $\mathrm{A}_1$형은 $\mathbb{Z}_2$와 동형이다. 콕세터 군의 기약 성분의 (2)에 의해 나머지 두 군은 $\mathbb{Z}_2 \times D_6$과 $\mathbb{Z}_2 \times \mathbb{Z}_2 \times D_3$이다.

[[direct-product-examples|직곱의 예]]의 (5)에 의해 $D_6 \cong D_3 \times \mathbb{Z}_2$이므로 뒤의 두 군은 서로 동형이다. $D_{12}$에는 위수가 $12$인 원소가 있다([[dihedral-group|이면체군]]의 (5)). $\mathbb{Z}_2 \times D_6$의 원소의 위수는 [[external-direct-product|두 군의 직곱]]의 (2)에 의해 $1$이나 $2$와 $D_6$의 원소의 위수 $1, 2, 3, 6$의 최소공배수이므로 $6$ 이하이고, 위수가 $6$인 원소가 있다. $S_4$의 원소의 위수는 순환 분해의 길이의 최소공배수이고([[order-of-a-permutation|치환의 위수]]의 (3)) 길이의 합이 $4$ 이하이므로 $1, 2, 3, 4$뿐이다. 따라서 $S_4$, $D_{12}$, $\mathbb{Z}_2 \times D_6$은 어느 둘도 동형이 아니고, 답은 세 가지이다.

**3.** [[finite-reflection-group|유한 반사군]]의 (4)에 의해 $\mathbb{R}^3$ 위의 유한 반사군은 모두 반사 근계 $\Phi \subseteq \mathbb{R}^3$의 $W(\Phi)$이고, 단순계의 원소의 개수는 계수이므로 $3$ 이하이다. 유한 콕세터 군의 분류의 (4)에 의해 형이 같은 것끼리 직교사상으로 옮겨지고, (3)에 의해 꼭짓점이 $3$개 이하인 형은 모두 나타난다. 1의 네 형의 꼭짓점의 개수는 차례로 $3$, $2$, $3$, $4$이므로, $\mathrm{A}_1 \times \mathrm{A}_1 \times \mathrm{A}_2$를 뺀 세 가지이다.
:::

:::exercise[길이의 분포가 같은 두 콕세터 계]
콕세터 계 $(W; s_1, \dots, s_4)$는 $\mathrm{B}_2 \times \mathrm{A}_2$형, $(W'; s'_1, \dots, s'_4)$은 $\mathrm{A}_1 \times \mathrm{A}_3$형이라 하자.

1. $\operatorname{Pc}_W(q) = \operatorname{Pc}_{W'}(q)$임을 보이고 위수를 구하라.
2. $W$와 $W'$은 동형이 아님을 보여라.
3. 푸앵카레 다항식이 같지만 군이 동형이 아닌 두 콕세터 계가 있고, 군은 동형이지만 푸앵카레 다항식이 다른 두 콕세터 계도 있다. 뒤의 것의 예를 $W'$을 써서 하나 들어라.
:::

:::solution
**1.** [[poincare-polynomial-of-a-coxeter-group|콕세터 군의 푸앵카레 다항식]]의 (4)에 의해 다항식은 기약 성분의 다항식의 곱이다. [[poincare-polynomials-of-the-classical-types|고전형의 푸앵카레 다항식]]의 (1), (2)에 의해 $\mathrm{A}_1$, $\mathrm{A}_2$, $\mathrm{A}_3$, $\mathrm{B}_2$형의 다항식은 차례로 $g_2$, $g_2g_3$, $g_2g_3g_4$, $g_2g_4$이다. 따라서
$$
\begin{aligned}
\operatorname{Pc}_W(q) &= g_2g_4 \cdot g_2g_3, \\
\operatorname{Pc}_{W'}(q) &= g_2 \cdot g_2g_3g_4
\end{aligned}
$$
이고 둘은 같다. $q = 1$을 넣으면 위수는 둘 다 $2 \cdot 2 \cdot 3 \cdot 4 = 48$이다.

**2.** [[components-of-a-coxeter-group|콕세터 군의 기약 성분]]의 (2)와 [[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]]의 (5)에 의해 $W \cong D_4 \times D_3$이다. $D_4$에는 위수가 $4$인 원소, $D_3$에는 위수가 $3$인 원소가 있으므로([[dihedral-group|이면체군]]의 (5)) [[external-direct-product|두 군의 직곱]]의 (2)에 의해 $W$에는 위수가 $\operatorname{lcm}(4, 3) = 12$인 원소가 있다.

$W' \cong \mathbb{Z}_2 \times S_4$이다([[symmetric-group-as-a-coxeter-group|대칭군의 콕세터 표시]]의 (2)). $S_4$의 원소의 위수는 $1, 2, 3, 4$뿐이다([[order-of-a-permutation|치환의 위수]]의 (3)). $1$이나 $2$와 이 수들의 최소공배수는 $1, 2, 3, 4, 6$ 가운데 하나이므로 $W'$에는 위수가 $12$인 원소가 없다. 따라서 $W$와 $W'$은 동형이 아니다.

**3.** [[coxeter-systems-with-isomorphic-groups|군은 동형이고 콕세터 계는 다른 예]]의 (2)에 의해 $W'$은 $\mathrm{B}_3$형 콕세터 계의 군과 동형이다. $\mathrm{B}_3$형의 다항식은 $g_2g_4g_6$이고 차수가 $1 + 3 + 5 = 9$인데, $\operatorname{Pc}_{W'}(q)$의 차수는 $1 + 1 + 2 + 3 = 7$이다.
:::

:::exercise[정이십면체의 군이 옮기는 점의 개수]
$\Phi$가 $3$차원 실내적공간 $E$ 안의 계수가 $3$인 반사 근계이고, 단순계 $\Delta = \{\alpha_1, \alpha_2, \alpha_3\}$의 콕세터 행렬이 $m(1, 2) = 5$, $m(2, 3) = 3$, $m(1, 3) = 2$라 하자. $W = W(\Phi)$이다.

1. $I = \{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$일 때 $W^I(q)$를 구하라.
2. $x \in E$, $x \ne 0$일 때 $x$의 궤도의 점의 개수가 될 수 있는 수를 모두 구하라.
:::

:::solution
**1.** 이 콕세터 계는 $\mathrm{H}_3$형이므로 [[orders-of-finite-coxeter-groups|유한 콕세터 군의 위수]]의 (2)에 의해 $\operatorname{Pc}_W(q) = g_2g_6g_{10}$이다. [[poincare-polynomials-of-the-classical-types|고전형의 푸앵카레 다항식]]의 (4)에 의해 $\operatorname{Pc}_{W_I}(q)$는 차례로 $g_2g_5$, $g_2g_3$, $g_2g_2$이다. 또
$$
\begin{aligned}
g_{10} &= (1 + q^5)g_5, \\
g_6 &= (1 + q^3)g_3, \\
g_6 &= (1 + q^2 + q^4)g_2
\end{aligned}
$$
이다. [[poincare-polynomial-of-a-coxeter-group|콕세터 군의 푸앵카레 다항식]]의 (3)에 의해 $\operatorname{Pc}_W(q) = W^I(q)\operatorname{Pc}_{W_I}(q)$이고, $\mathbb{Z}[q]$는 정역이므로 $0$이 아닌 $\operatorname{Pc}_{W_I}(q)$를 양변에서 지울 수 있다. 따라서 $W^I(q)$는 다음과 같다.

| $I$ | $W^I(q)$ | $q = 1$ |
|---|---|---|
| $\{1, 2\}$ | $(1 + q^5)g_6$ | $12$ |
| $\{2, 3\}$ | $(1 + q^3)g_{10}$ | $20$ |
| $\{1, 3\}$ | $(1 + q^2 + q^4)g_{10}$ | $30$ |

**2.** [[closed-chamber-is-a-fundamental-domain|닫힌 방과 안정자]]의 (2)에 의해 궤도마다 닫힌 방의 점이 있으므로 $x \in \overline{C}_\Delta$라 해도 된다. $I = I(x)$라 하면 [[orbit-lengths|궤도의 점과 길이]]의 (1)에 의해 궤도의 점은 $|W|/|W_I|$개이고, $|W| = 120$이다.

$\Delta$는 $E$의 기저이므로 $x \ne 0$이면 세 단순근 모두와 직교할 수는 없다. 따라서 $I \ne \{1, 2, 3\}$이다. $|W_I|$는 $I = \emptyset$이면 $1$, 원소가 하나이면 $2$, 둘이면 $10$, $6$, $4$이다. 그러므로 가능한 값은 $120$, $60$, $12$, $20$, $30$ 안에 있다.

다섯 값은 모두 나온다. $\Delta$가 기저이므로 임의의 실수 $t_1, t_2, t_3$에 대하여 모든 $i$에서 $\langle x, \alpha_i \rangle = t_i$인 $x \in E$가 있다. ($x$를 $(\langle x, \alpha_1 \rangle, \langle x, \alpha_2 \rangle, \langle x, \alpha_3 \rangle)$로 보내는 선형사상 $E \to \mathbb{R}^3$은 핵이 $\{0\}$이고 두 공간의 차원이 같으므로 전사이다.) $i \in I$이면 $t_i = 0$, $i \notin I$이면 $t_i = 1$로 두면 $x \in \overline{C}_\Delta$이고 $I(x) = I$이다.

$12$, $20$, $30$은 정이십면체의 꼭짓점, 면, 모서리의 개수와 같다.
:::

:::exercise[가장 긴 원소가 모든 벡터를 뒤집는 형]
$(W; s_1, \dots, s_n)$이 $\mathrm{B}_n$($n \ge 3$), $\mathrm{E}_7$, $\mathrm{E}_8$, $\mathrm{H}_3$, $\mathrm{H}_4$ 가운데 하나의 형인 콕세터 계이고 $w_0$이 가장 긴 원소라 하자. $\varepsilon$은 부호 준동형이다.

1. 콕세터 그래프에서 자기 자신으로의 동형사상은 항등사상뿐임을 보여라.
2. 모든 $v \in V_M$에서 $w_0v = -v$임을 보여라.
3. $n$이 홀수이면 $W \cong \operatorname{Ker} \varepsilon \times \mathbb{Z}_2$임을 보여라.
4. $\mathrm{A}_3$형에서는 3의 결론이 틀림을 보여라.
:::

:::solution
번호를 바꾸어 콕세터 그래프가 목록의 그래프와 같다고 하자([[coxeter-system|콕세터 계]]의 (5)).

**1.** $f$가 그런 동형사상이라 하자. $f$는 차수와 표를 보존한다.

*$\mathrm{B}_n$($n \ge 3$).* 표가 $4$인 변은 $\{n-1, n\}$ 하나이므로 $f$는 이 두 점의 집합을 자신으로 보낸다. $n$의 차수는 $1$, $n - 1$의 차수는 $2$이므로 $f(n) = n$, $f(n-1) = n - 1$이다. $f(i + 1) = i + 1$이고 $f(i) = i$이며 $i \ge 2$이면, $f(i - 1)$은 $i$의 이웃이고 $i + 1$이 아니므로 $f(i - 1) = i - 1$이다. 차례로 내려가면 $f$는 항등사상이다.

*$\mathrm{H}_3$, $\mathrm{H}_4$.* 표가 $5$인 변은 $\{1, 2\}$ 하나이고 $1$의 차수는 $1$, $2$의 차수는 $2$이므로 $f(1) = 1$, $f(2) = 2$이다. 위와 같이 줄을 따라 차례로 올라가면 $f$는 항등사상이다.

*$\mathrm{E}_n$($n = 7, 8$).* 차수가 $3$인 꼭짓점은 $4$ 하나이므로 $f(4) = 4$이다. $4$를 빼면 남은 연결 성분은 $\{2\}$, $\{1, 3\}$, $\{5, \dots, n\}$이고 크기는 $1$, $2$, $n - 4 \ge 3$으로 서로 다르다. $f$는 연결 성분을 크기가 같은 연결 성분으로 보내므로 셋을 저마다 자신으로 보낸다. 각 연결 성분은 $4$와 이웃한 꼭짓점 하나에서 시작하는 한 줄이다. $f(4) = 4$이므로 그 꼭짓점이 고정되고, 줄을 따라 가면 모두 고정된다.

**2.** [[classification-of-finite-coxeter-groups|유한 콕세터 군의 분류]]의 (2)에 의해 $W$는 유한군이다. [[longest-element-of-a-coxeter-group|콕세터 군의 가장 긴 원소]]의 (4)의 치환 $\tau$는 $m(\tau(i), \tau(j)) = m(i, j)$를 만족하므로 콕세터 그래프에서 자기 자신으로의 동형사상이다. 1에 의해 $\tau$는 항등치환이다. 따라서 모든 $i$에서 $w_0\alpha_i = -\alpha_i$이고, $\alpha_1, \dots, \alpha_n$은 $V_M$의 기저이므로 모든 $v$에서 $w_0v = -v$이다.

**3.** 먼저 모든 $w \in W$에서 $w$가 $V_M$에 작용하는 선형사상의 행렬식이 $\varepsilon(w)$임을 보이자. [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 (3)에 의해 행렬식은 곱을 곱으로 보내므로 $w = s_i$에서만 보면 된다. $s_i\alpha_i = -\alpha_i$이고 $j \ne i$이면 $s_i\alpha_j = \alpha_j - 2B(\alpha_i, \alpha_j)\alpha_i$이다. 그러므로 단순근을 기저로 한 행렬의 $i$번째 열은 $(i, i)$ 성분만 $-1$이고 나머지가 $0$이며, $i$번째 행과 열을 지우면 단위행렬이다. [[cofactor-expansion|여인수 전개]]의 (1)로 $i$번째 열을 따라 전개하면 행렬식은 $-1 = \varepsilon(s_i)$이다.

2에 의해 $w_0$의 행렬식은 $(-1)^n$이다(선형사상의 행렬식과 대각합의 (5)). $n$이 홀수이므로 $\varepsilon(w_0) = -1$이다. $H = \operatorname{Ker} \varepsilon$, $Z = \{1, w_0\}$이라 하면 $w_0^2 = 1$이므로 $Z$는 부분군이고 $Z \cong \mathbb{Z}_2$이다. $w_0 \notin H$이므로 $H \cap Z = \{1\}$이다. $\tau$가 항등치환이므로 콕세터 군의 가장 긴 원소의 (4)에 의해 모든 $i$에서 $w_0s_iw_0 = s_i$이고, 따라서 $w_0$은 $W$의 모든 원소와, 특히 $H$의 원소와 교환한다. $w \in W$이면 $\varepsilon(w) = 1$일 때 $w = w \cdot 1$이고, $\varepsilon(w) = -1$일 때 $ww_0 \in H$이며 $w = (ww_0)w_0$이다. 따라서 $W$는 $H$와 $Z$의 내부 직곱이고 [[internal-direct-product|내부 직곱]]의 (2)에 의해 $W \cong \operatorname{Ker} \varepsilon \times \mathbb{Z}_2$이다.

**4.** $\mathrm{A}_3$형의 군은 $S_4$와 동형이고 $n = 3$은 홀수이다. $\operatorname{Ker} \varepsilon \times \mathbb{Z}_2$에서 첫째 성분이 항등원이고 둘째 성분이 $\mathbb{Z}_2$의 $0$이 아닌 원소인 것은, 항등원이 아니고 모든 원소와 교환한다. 그런데 [[center-of-symmetric-group|대칭군의 중심]]의 (1)에 의해 $S_4$에서 모든 원소와 교환하는 것은 항등치환뿐이다. 따라서 두 군은 동형이 아니다. $\mathrm{A}_3$의 그래프에는 $i$를 $4 - i$로 보내는, 항등사상이 아닌 동형사상이 있다.
:::

:::exercise[서로 직교하는 거울 네 장의 틀]
$\Phi = \Phi(\mathrm{H}_4) \subseteq \mathbb{R}^4$이고 $W = W(\Phi)$라 하자. 둘씩 서로 직교하는 근 $\beta_1, \beta_2, \beta_3, \beta_4 \in \Phi$로 만든 집합 $\{\pm\beta_1, \pm\beta_2, \pm\beta_3, \pm\beta_4\}$를 **틀**이라 하자. $w \in W$는 틀을 틀로 보낸다.

1. 어느 틀이든 $W$의 원소로 $\{\pm e_1, \pm e_2, \pm e_3, \pm e_4\}$로 옮길 수 있음을 보여라.
2. 틀은 모두 몇 개인가?
3. 틀 하나를 자기 자신으로 보내는 $W$의 원소는 몇 개인가?
:::

:::solution
**1.** 둘씩 직교하는 근 $\beta_1, \dots, \beta_4$를 잡자. [[root-system-h4|H₄형 반사 근계]]의 (4)에 의해 $u(\beta_1) = e_1$인 $u \in W$가 있다. $u$는 직교사상이므로 $u(\beta_2)$는 $e_1$과 직교하는 근, 곧 [[root-system-h3|H₃형 반사 근계]]의 $\Phi(\mathrm{H}_3)$의 원소이다. $e_2 \in \Phi(\mathrm{H}_3)$이고 그 항목의 (3)에 의해 $v(u(\beta_2)) = e_2$인 $v \in W(\Phi(\mathrm{H}_3))$이 있다. $\Phi(\mathrm{H}_3) \subseteq \Phi$이므로 $v \in W$이고, $e_1$은 $\Phi(\mathrm{H}_3)$의 모든 원소와 직교하므로 [[finite-reflection-group|유한 반사군]]의 (1)에 의해 $v(e_1) = e_1$이다.

$w = vu$라 하면 $w(\beta_1) = e_1$, $w(\beta_2) = e_2$이고 $w(\beta_3)$, $w(\beta_4)$는 $e_1$, $e_2$와 직교하는 근이다. 첫째와 둘째 좌표가 모두 $0$인 근을 H₄형 반사 근계의 목록에서 찾자. (나)에는 $0$인 좌표가 없고 (다)에는 $0$인 좌표가 하나뿐이므로 (가)의 $\pm e_3$, $\pm e_4$의 넷뿐이다. $w(\beta_3)$과 $w(\beta_4)$는 서로 직교하므로 하나는 $\pm e_3$, 다른 하나는 $\pm e_4$ 가운데 있다. 따라서 $w$는 틀을 $\{\pm e_1, \pm e_2, \pm e_3, \pm e_4\}$로 보낸다.

**2.** 둘씩 직교하는 근의 순서 있는 네 짝 $(\beta_1, \beta_2, \beta_3, \beta_4)$를 센다. $\beta_1$은 $120$가지이다. $\beta_1$과 직교하는 근의 개수는, 1의 $u$가 내적을 보존하는 $\Phi$의 전단사이므로 $e_1$과 직교하는 근의 개수 $|\Phi(\mathrm{H}_3)| = 30$과 같다. $\beta_1$, $\beta_2$ 모두와 직교하는 근의 개수는, 1의 $w$로 옮기면 $e_1$, $e_2$와 직교하는 근의 개수 $4$와 같다. $\beta_3$을 그 넷 가운데 하나로 고르면 $\beta_4$는 $\beta_3$과 직교하는 $2$가지이다. 모두
$$
120 \cdot 30 \cdot 4 \cdot 2 = 28800
$$
가지이다.

틀 하나에서 나오는 순서 있는 네 짝은, 네 쌍 $\{\beta, -\beta\}$를 늘어놓는 $4!$가지와 쌍마다 하나를 고르는 $2^4$가지로 $24 \cdot 16 = 384$개이다. 따라서 틀은 $28800 / 384 = 75$개이다.

**3.** $W$는 틀 전체의 집합에 작용하고, 1에 의해 궤도는 하나이며 점은 $75$개이다. [[orders-of-finite-coxeter-groups|유한 콕세터 군의 위수]]의 (1)에 의해 $|W| = 14400$이므로 [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (3)에 의해 안정자의 원소는 $14400 / 75 = 192$개이다.
:::
