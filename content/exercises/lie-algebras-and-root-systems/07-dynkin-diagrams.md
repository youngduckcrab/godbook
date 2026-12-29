---
written_by: Claude
status: reviewed
sources:
  - ref: etingof-lie-groups
    loc: "Exercise 23.17, p. 120 — 문제 '행렬식으로 걸러지는 도형과 걸러지지 않는 도형'의 1이 이 연습문제의 일부와 겹친다(행렬에 곱하면 영벡터가 되는 벡터를 찾는다)"
added: 2026-12-29
---

:::exercise[번호가 뒤섞인 카르탕 행렬]
근계 $\Phi$의 번호 붙인 밑 $\alpha_1, \dots, \alpha_5$의 카르탕 행렬이
$$
\begin{pmatrix}
2 & 0 & -2 & -1 & 0 \\
0 & 2 & 0 & 0 & -3 \\
-1 & 0 & 2 & 0 & 0 \\
-1 & 0 & 0 & 2 & 0 \\
0 & -1 & 0 & 0 & 2
\end{pmatrix}
$$
이다.

1. $\Phi$의 딘킨 도형을 그리고, 각 기약 성분의 형과 긴 단순근을 말하라.
2. $\Phi$의 근은 모두 몇 개인가?
3. 각 기약 성분의 가장 높은 근을 $\alpha_1, \dots, \alpha_5$로 나타내라.
4. 쌍대 근계 $\Phi^\vee$의 형을 말하라.
:::

:::solution
$c_{ij}$를 $(i, j)$ 성분이라 하자.

**1.** $i < j$이고 $c_{ij} \ne 0$인 $(i, j)$는 $(1, 3)$, $(1, 4)$, $(2, 5)$이고 곱 $c_{ij}c_{ji}$는 차례로 $2$, $1$, $3$이다. 그러므로 변은 $\{1, 3\}$(겹수 $2$), $\{1, 4\}$(겹수 $1$), $\{2, 5\}$(겹수 $3$)이다. [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]]의 (2)에 의해 성분이 $-1$인 행의 번호가 긴 근이다. $c_{31} = -1$, $c_{13} = -2$이므로 화살표는 $3$에서 $1$로 가고, $c_{52} = -1$, $c_{25} = -3$이므로 화살표는 $5$에서 $2$로 간다.

연결 성분은 $\{1, 3, 4\}$와 $\{2, 5\}$이다. 앞의 것은 $4$, $1$, $3$의 순서로 한 줄이고 끝의 변이 겹수 $2$, 화살표가 끝점 $3$에서 가운데로 가므로 $\mathrm{C}_3$이다. $4, 1, 3$이 표의 $1, 2, 3$이다. 뒤의 것은 $\mathrm{G}_2$이고 $5, 2$가 표의 $1, 2$이다. 같은 항목의 (6)과 (5)에 의해 $\Phi$의 기약 성분은 $\mathrm{C}_3$형과 $\mathrm{G}_2$형이다. 긴 단순근은 $\mathrm{C}_3$형 성분에서 $\alpha_3$, $\mathrm{G}_2$형 성분에서 $\alpha_5$이다.

**2.** $\mathrm{C}_3$형 근계의 근은 $2 \cdot 3^2 = 18$개이고([[classical-root-systems|고전형 근계]]의 (1)), $\mathrm{G}_2$형은 $12$개이다([[exceptional-root-systems|예외형 근계와 분류의 완성]]의 (5)). 서로 다른 기약 성분은 공통 원소가 없으므로 모두 $30$개이다.

**3.** [[cartan-matrix-determines-the-root-system|카르탕 행렬은 근계를 정한다]]의 (1)에 의해, 표의 번호에 맞춘 밑에서 가장 높은 근의 계수는 근계를 좌표로 나타낸 모형의 것과 같다. $\mathrm{C}_3$에서는 $(2, 2, 1)$이고(고전형 근계의 (5)) $\mathrm{G}_2$에서는 $(2, 3)$이다(예외형 근계와 분류의 완성의 (7)). 번호를 되돌리면
$$
2\alpha_4 + 2\alpha_1 + \alpha_3, \qquad 2\alpha_5 + 3\alpha_2
$$
이다.

**4.** 카르탕 행렬과 딘킨 도형의 (7)에 의해 $\Phi^\vee$의 도형은 화살표를 모두 뒤집은 것이다. $\mathrm{C}_3$은 $\mathrm{B}_3$이 되고 $\mathrm{G}_2$는 다시 $\mathrm{G}_2$이다. 따라서 $\Phi^\vee$는 $\mathrm{B}_3 \times \mathrm{G}_2$형이다.
:::

:::exercise[카르탕 행렬의 행렬식]
$\ell \ge 3$이고 $C$가 공집합이 아닌 근계의 $\ell \times \ell$ 카르탕 행렬이라 하자. 딘킨 도형에서 꼭짓점 $\ell$이 꼭짓점 $\ell - 1$하고만 이어져 있고 그 변의 겹수가 $m$이라 하자. $C$에서 마지막 행과 열을 지운 행렬을 $C'$, 마지막 두 행과 두 열을 지운 행렬을 $C''$이라 하자.

1. $\det C = 2\det C' - m\det C''$임을 보여라.
2. 번호 붙인 밑의 번호를 바꾸어도 카르탕 행렬의 행렬식은 바뀌지 않음을 보여라. 그래서 이 수를 형의 행렬식이라 부를 수 있다.
3. 다음 표를 확인하라.

| 형 | 행렬식 |
|---|---|
| $\mathrm{A}_\ell$ | $\ell + 1$ |
| $\mathrm{B}_\ell$, $\mathrm{C}_\ell$ | $2$ |
| $\mathrm{D}_\ell$ | $4$ |
| $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$ | $3$, $2$, $1$ |
| $\mathrm{F}_4$, $\mathrm{G}_2$ | $1$ |
:::

:::solution
**1.** $C$의 마지막 행에서 $0$이 아닌 성분은 $c_{\ell,\ell-1}$과 $c_{\ell,\ell} = 2$뿐이다. [[cofactor-expansion|여인수 전개]]의 (2)에 의해
$$
\det C = 2\det C' - c_{\ell,\ell-1}\det M
$$
이고, $M$은 $C$에서 마지막 행과 $\ell - 1$번째 열을 지운 행렬이다. $M$의 마지막 열은 $C$의 마지막 열에서 온 것이고, $0$이 아닌 성분은 맨 아래의 $c_{\ell-1,\ell}$뿐이다. 이 열로 전개하면((1)) 부호는 $+$이고 $\det M = c_{\ell-1,\ell}\det C''$이다. $c_{\ell,\ell-1}c_{\ell-1,\ell} = m$이므로 식을 얻는다.

**2.** 번호 두 개를 맞바꾸면 카르탕 행렬에서는 두 행을 맞바꾸고 같은 번호의 두 열을 맞바꾼다. [[determinant-of-transpose|전치행렬의 행렬식]]의 (6)에 의해 열을 맞바꾸면 행렬식의 부호가 바뀌고, (1)에 의해 행을 맞바꾸어도 그렇다. 부호가 두 번 바뀌므로 행렬식은 그대로이다. 번호를 바꾸는 모든 방법은 두 개씩 맞바꾸기를 거듭한 것이다([[product-of-transpositions|호환의 곱으로 나타내기]]의 (2)).

**3.** 형 $\mathrm{X}$의 행렬식을 $d(\mathrm{X})$로 쓰자. 도형이 연결되지 않으면 행렬이 블록 대각이므로 행렬식은 성분마다의 행렬식의 곱이다([[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (4)). 계수가 $1$이면 행렬식은 $2$이고, 계수가 $2$이고 겹수 $m$인 변이 있으면 $4 - m$이다. 따라서
$$
\begin{gathered}
d(\mathrm{A}_1) = 2, \quad d(\mathrm{A}_2) = 3, \\
d(\mathrm{B}_2) = 2, \quad d(\mathrm{G}_2) = 1
\end{gathered}
$$
이다. 이제 2로 번호를 바꾸어 끝점을 마지막에, 그 이웃을 그 앞에 두고 1을 쓴다.

*$\mathrm{A}_\ell$.* $\ell \ge 3$이면 $d(\mathrm{A}_\ell) = 2d(\mathrm{A}_{\ell-1}) - d(\mathrm{A}_{\ell-2})$이고, 귀납법으로 $2\ell - (\ell - 1) = \ell + 1$이다.

*$\mathrm{B}_\ell$, $\mathrm{C}_\ell$.* $\ell \ge 3$이라 하자. 꼭짓점 $\ell$을 지우면 $\mathrm{A}_{\ell-1}$, $\ell - 1$까지 지우면 $\mathrm{A}_{\ell-2}$가 남는다. $m = 2$이므로 행렬식은 $2\ell - 2(\ell - 1) = 2$이다.

*$\mathrm{D}_\ell$.* 끝점 $1$과 그 이웃 $2$를 지운다. $\mathrm{D}_4$에서 $1$을 지우면 가운데가 $2$인 $\mathrm{A}_3$이, $1$과 $2$를 지우면 변이 없는 두 점이 남으므로 $d(\mathrm{D}_4) = 2 \cdot 4 - 2 \cdot 2 = 4$이다. $\mathrm{D}_5$에서는 $\mathrm{D}_4$와 $\mathrm{A}_3$이 남아 $2 \cdot 4 - 4 = 4$이고, $\ell \ge 6$이면 $\mathrm{D}_{\ell-1}$과 $\mathrm{D}_{\ell-2}$가 남아 귀납법으로 $2 \cdot 4 - 4 = 4$이다.

*$\mathrm{E}_\ell$.* 끝점은 $\ell$이고 이웃은 $\ell - 1$이다. $\mathrm{E}_6$에서 $6$을 지우면 $1, 3, 4, 5$가 한 줄이고 $4$에 $2$가 붙은 $\mathrm{D}_5$가, $5$까지 지우면 $1, 3, 4, 2$가 한 줄인 $\mathrm{A}_4$가 남는다. 따라서
$$
\begin{aligned}
d(\mathrm{E}_6) &= 2 \cdot 4 - 5 = 3, \\
d(\mathrm{E}_7) &= 2 \cdot 3 - 4 = 2, \\
d(\mathrm{E}_8) &= 2 \cdot 2 - 3 = 1
\end{aligned}
$$
이다. 둘째 줄은 $\mathrm{E}_6$과 $\mathrm{D}_5$, 셋째 줄은 $\mathrm{E}_7$과 $\mathrm{E}_6$이 남는 것을 썼다.

*$\mathrm{F}_4$.* $4$를 지우면 $\mathrm{B}_3$, $3$까지 지우면 $\mathrm{A}_2$가 남고 $m = 1$이므로 $2 \cdot 2 - 3 = 1$이다.
:::

:::exercise[가장 높은 근과 직교하는 근]
$\Phi$가 유한차원 실내적공간 $E$ 안의 기약 근계이고 $\alpha_1, \dots, \alpha_\ell$이 번호 붙인 밑이며 $\theta$가 그 밑에 관한 가장 높은 근이라 하자. $S = \{i : \langle \theta, \alpha_i \rangle = 0\}$으로 둔다.

1. $\theta$와 직교하는 근의 집합 $\Phi_0 = \{\beta \in \Phi : \beta \perp \theta\}$는 $\Phi \cap \operatorname{span}\{\alpha_i : i \in S\}$와 같음을 보여라. 따라서 $S \ne \emptyset$이면 $\Phi_0$의 딘킨 도형은 $\Phi$의 딘킨 도형의 $S$ 위의 부분도형이다.
2. $\mathrm{C}_3$, $\mathrm{D}_4$, $\mathrm{F}_4$, $\mathrm{G}_2$, $\mathrm{E}_8$형에서 $\Phi_0$의 형을 구하라.
3. $\Phi$가 $\mathrm{E}_8$형일 때 $n(\beta, \theta) = 1$인 $\beta \in \Phi$는 몇 개인가?
:::

:::solution
**1.** [[irreducible-root-system|기약 근계와 가장 높은 근]]의 (5)의 (i)에 의해 모든 $i$에서 $\langle \theta, \alpha_i \rangle \ge 0$이다. $\beta = k_1\alpha_1 + \cdots + k_\ell\alpha_\ell$이 양근이면
$$
\langle \beta, \theta \rangle = \sum_{i=1}^{\ell} k_i\langle \alpha_i, \theta \rangle
$$
의 모든 항이 $0$ 이상이다. 그러므로 이 값이 $0$인 것은 정확히 모든 $i \notin S$에서 $k_i = 0$일 때, 곧 $\beta \in \operatorname{span}\{\alpha_i : i \in S\}$일 때이다. 음근은 부호를 바꾸어 같은 결론을 얻는다. $S = \emptyset$이면 $\Phi_0 = \emptyset$이고, $S \ne \emptyset$이면 나머지는 [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]]의 (5)이다.

**2.** [[classical-root-systems|고전형 근계]]와 [[exceptional-root-systems|예외형 근계와 분류의 완성]]의 모형과 밑을 쓴다. $\theta$는 앞 항목의 (5), 뒤 항목의 (7)에 있다. 단순근과의 내적이 $0$이 아닌 것만 찾으면 된다.

| 형 | $\theta$ | $S$에 들지 않는 번호 | $S$ |
|---|---|---|---|
| $\mathrm{C}_3$ | $2e_1$ | $1$ | $2, 3$ |
| $\mathrm{D}_4$ | $e_1 + e_2$ | $2$ | $1, 3, 4$ |
| $\mathrm{F}_4$ | $e_1 + e_2$ | $1$ | $2, 3, 4$ |
| $\mathrm{G}_2$ | $-e_1 - e_2 + 2e_3$ | $1$ | $2$ |
| $\mathrm{E}_8$ | $e_1 + e_2$ | $8$ | $1, \dots, 7$ |

예를 들어 $\mathrm{F}_4$에서 $\alpha_1 = e_2 - e_3$과의 내적은 $1$이고, $e_3 - e_4$, $e_4$, $\frac{1}{2}(e_1 - e_2 - e_3 - e_4)$와의 내적은 $0$이다. $\mathrm{E}_8$에서는 $\alpha_8 = e_2 - e_3$만 내적이 $1$이고, $\alpha_1$과의 내적은 $\frac{1}{2} - \frac{1}{2} = 0$이다.

부분도형을 읽자. $\mathrm{C}_3$에서는 겹수 $2$인 변 하나가 남아 $\mathrm{B}_2$형이다. $\mathrm{D}_4$에서는 가운데 점이 빠져 변이 없는 세 점이 남으므로 $\mathrm{A}_1 \times \mathrm{A}_1 \times \mathrm{A}_1$형이다. $\mathrm{F}_4$에서는 $2, 3, 4$가 한 줄이고 화살표가 끝점 $2$에서 $3$으로 가므로 $\mathrm{C}_3$형이다. $\mathrm{G}_2$에서는 점 하나가 남아 $\mathrm{A}_1$형이다. $\mathrm{E}_8$에서는 $\mathrm{E}_7$형이다.

**3.** $\mathrm{E}_8$형의 근은 길이가 모두 같으므로, $\beta \ne \pm\theta$이면 [[two-roots-in-a-root-system|근계의 두 근]]의 (2)에 의해 $n(\beta, \theta) \in \{-1, 0, 1\}$이다. 값이 $0$인 근은 2에 의해 $\mathrm{E}_7$형 근계를 이루므로 $126$개이다. $\beta$를 $-\beta$로 보내면 값이 $1$인 근과 $-1$인 근이 짝지어지므로 두 종류의 개수는 같다. 그 수를 $N$이라 하면
$$
240 = 2 + 126 + 2N
$$
이고 $N = 56$이다.
:::

:::exercise[근계의 자기동형은 몇 개인가]
$\Phi$가 유한차원 실내적공간 $E$ 안의 공집합이 아닌 근계이고 $\alpha_1, \dots, \alpha_\ell$이 번호 붙인 밑, $\Gamma$가 그 딘킨 도형이라 하자. $\Phi$에서 $\Phi$로의 근계의 동형사상 전체의 집합을 $\operatorname{Aut}(\Phi)$로 쓰고, $\Gamma$에서 $\Gamma$로의 도형의 동형사상의 개수를 $a$라 하자.

1. $|\operatorname{Aut}(\Phi)| = a\,|W(\Phi)|$임을 보여라.
2. $\mathrm{A}_\ell$, $\mathrm{B}_\ell$, $\mathrm{D}_\ell$형에서 이 수를 구하라.
3. $n \ge 5$이면 $\operatorname{Aut}(\Phi(\mathrm{D}_n))$은 부호 치환 전체의 집합이지만 $n = 4$이면 그렇지 않음을 보여라.
:::

:::solution
**1.** $\Delta = \{\alpha_1, \dots, \alpha_\ell\}$이라 하고, $\gamma(\Delta) = \Delta$인 $\gamma \in \operatorname{Aut}(\Phi)$ 전체의 집합을 $A_0$이라 하자.

*$A_0$의 원소는 $a$개이다.* $\gamma \in A_0$이면 $\gamma(\alpha_i) = \alpha_{\tau(i)}$인 전단사 $\tau$가 있고, $\gamma$가 $n$을 보존하므로 모든 $i$, $j$에서 $c_{\tau(i)\tau(j)} = c_{ij}$이다. 카르탕 행렬과 딘킨 도형은 서로를 정하므로([[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]]의 (2)) 이것은 $\tau$가 $\Gamma$의 동형사상이라는 것과 같다. 거꾸로 $\tau$가 $\Gamma$의 동형사상이면 $\alpha_1, \dots, \alpha_\ell$과 $\alpha_{\tau(1)}, \dots, \alpha_{\tau(\ell)}$의 카르탕 행렬이 같으므로, [[cartan-matrix-determines-the-root-system|카르탕 행렬은 근계를 정한다]]의 (1)에 의해 모든 $i$에서 $\gamma(\alpha_i) = \alpha_{\tau(i)}$인 $\gamma \in \operatorname{Aut}(\Phi)$가 정확히 하나 있다.

*짝짓기.* $\varphi \in \operatorname{Aut}(\Phi)$이면 $\varphi(\Delta)$는 밑이므로([[base-of-a-root-system|근계의 밑]]의 (5)) $w(\Delta) = \varphi(\Delta)$인 $w \in W(\Phi)$가 정확히 하나 있다([[weyl-group-acts-simply-transitively|바일 군의 길이와 단순 추이성]]의 (3)의 (ii)). 이때 $w^{-1} \circ \varphi \in A_0$이다. 거꾸로 $w \in W(\Phi)$와 $\gamma \in A_0$이면 $\varphi = w \circ \gamma$는 $\operatorname{Aut}(\Phi)$의 원소이고 $\varphi(\Delta) = w(\Delta)$이므로, $\varphi$에서 정한 쌍은 다시 $(w, \gamma)$이다. 따라서 $\varphi$와 쌍 $(w, \gamma)$는 하나씩 짝지어지고 개수는 $|W(\Phi)| \cdot a$이다.

**2.** 바일 군의 위수는 [[classical-root-systems|고전형 근계]]의 (4)에 있다. $a$를 세자.

$\mathrm{A}_\ell$은 한 줄이다. $\ell = 1$이면 $a = 1$이고, $\ell \ge 2$이면 끝점은 끝점으로 가므로 그대로 두는 것과 순서를 뒤집는 것뿐이어서 $a = 2$이다. $\mathrm{B}_\ell$에서는 화살표가 있는 변의 두 끝이 그대로여야 하고, 거기서 한 줄을 따라가면 나머지 점도 그대로이므로 $a = 1$이다. $\mathrm{D}_4$에서는 이웃이 셋인 점 $2$가 그대로이고 잎 $1, 3, 4$는 아무렇게나 바꾸어도 되므로 $a = 6$이다. $\ell \ge 5$인 $\mathrm{D}_\ell$에서는 이웃이 셋인 점이 $\ell - 2$ 하나이고, 그 이웃 가운데 잎이 아닌 것은 $\ell - 3$ 하나이다. 따라서 $1, \dots, \ell - 2$는 모두 그대로이고 $\ell - 1$과 $\ell$만 맞바꿀 수 있어 $a = 2$이다.

| 형 | $\lvert\operatorname{Aut}(\Phi)\rvert$ |
|---|---|
| $\mathrm{A}_1$ | $2$ |
| $\mathrm{A}_\ell$, $\ell \ge 2$ | $2(\ell + 1)!$ |
| $\mathrm{B}_\ell$, $\ell \ge 2$ | $2^\ell\,\ell!$ |
| $\mathrm{D}_4$ | $6 \cdot 192 = 1152$ |
| $\mathrm{D}_\ell$, $\ell \ge 5$ | $2^\ell\,\ell!$ |

**3.** 부호 치환은 직교사상이고 $\Phi(\mathrm{D}_n)$을 자기 자신으로 보내므로 $\operatorname{Aut}(\Phi(\mathrm{D}_n))$의 원소이다. 부호 치환은 $2^n\,n!$개이다. $n \ge 5$이면 이 수가 2의 표의 값과 같으므로 둘은 같은 집합이다. $n = 4$이면 부호 치환은 $2^4 \cdot 24 = 384$개인데 $\operatorname{Aut}(\Phi(\mathrm{D}_4))$의 원소는 $1152$개이므로, 부호 치환이 아닌 것이 있다.
:::

:::exercise[F₄형 근계와 그 쌍대 근계를 겹치기]
$\Phi = \Phi(\mathrm{F}_4) \subseteq \mathbb{R}^4$라 하고, 선형사상 $T : \mathbb{R}^4 \to \mathbb{R}^4$을
$$
\begin{aligned}
T(x) = (&x_1 + x_2,\ x_1 - x_2, \\
&x_3 + x_4,\ x_3 - x_4)
\end{aligned}
$$
로 정하자.

1. $\Phi^\vee$의 원소를 모두 적어라.
2. $T(\Phi) = \Phi^\vee$이고 $T$가 $\Phi$에서 $\Phi^\vee$로의 근계의 동형사상임을 보여라.
3. $\Phi$의 짧은 근 전체는 $\mathbb{R}^4$ 안의 $\mathrm{D}_4$형 근계임을 보여라.
4. [[exceptional-root-systems|예외형 근계와 분류의 완성]]의 (4)의 밑을 차례로 $\alpha_1, \alpha_2, \alpha_3, \alpha_4$라 하자. $T(\alpha_i)$를 쌍대근 $\alpha_1^\vee, \dots, \alpha_4^\vee$로 나타내라.
:::

:::solution
**1.** 길이의 제곱은 $\pm e_i \pm e_j$에서 $2$, $\pm e_i$와 $\frac{1}{2}(\pm e_1 \pm e_2 \pm e_3 \pm e_4)$에서 $1$이다. $\alpha^\vee = 2\alpha / \langle \alpha, \alpha \rangle$이므로 $\Phi^\vee$의 원소는 다음 $48$개이다.

- $\pm e_i \pm e_j$($i < j$), $24$개
- $\pm 2e_i$, $8$개
- $\pm e_1 \pm e_2 \pm e_3 \pm e_4$, $16$개

**2.** $(x_1 + x_2)(y_1 + y_2) + (x_1 - x_2)(y_1 - y_2) = 2(x_1y_1 + x_2y_2)$이고 뒤의 두 좌표도 같으므로
$$
\langle T(x), T(y) \rangle = 2\langle x, y \rangle
$$
이다. 특히 $T$는 단사이고, 차원이 같으므로 벡터공간의 동형사상이다. $n(v, \alpha)$는 두 내적의 비이므로 $n(T(v), T(\alpha)) = n(v, \alpha)$이다. $T(\Phi) = \Phi^\vee$만 보이면 된다.

- $T(\pm e_1) = \pm(e_1 + e_2)$, $T(\pm e_2) = \pm(e_1 - e_2)$이고, $e_3$, $e_4$도 이렇게 $\pm(e_3 + e_4)$, $\pm(e_3 - e_4)$로 간다.
- $x = \frac{1}{2}(\pm e_1 \pm e_2 \pm e_3 \pm e_4)$이면 $x_1 + x_2$와 $x_1 - x_2$ 가운데 하나는 $\pm 1$이고 다른 하나는 $0$이다. 뒤의 두 좌표도 그렇다. 따라서 $T(x)$는 $i \in \{1, 2\}$, $j \in \{3, 4\}$인 $\pm e_i \pm e_j$이다.
- $T(e_1 + e_2) = 2e_1$, $T(e_1 - e_2) = 2e_2$, $T(e_3 + e_4) = 2e_3$, $T(e_3 - e_4) = 2e_4$이다.
- $i \in \{1, 2\}$, $j \in \{3, 4\}$이면 $T(\pm e_i \pm e_j)$의 네 좌표는 모두 $1$이거나 $-1$이다.

모든 상이 $\Phi^\vee$에 들고, $T$는 단사이며 두 집합의 원소가 모두 $48$개이므로 $T(\Phi) = \Phi^\vee$이다.

**3.** 2의 앞 두 줄에 의해 $T$는 짧은 근 $24$개를 $\pm e_i \pm e_j$ $24$개, 곧 $\Phi(\mathrm{D}_4)$의 원소로 보낸다. $T$는 단사이므로 짧은 근 전체는 $T^{-1}(\Phi(\mathrm{D}_4))$이다. $T^{-1}$은 내적을 $\frac{1}{2}$배로 바꾸는 벡터공간의 동형사상이므로 근계를 근계로 보내고 $n$을 보존한다([[root-system|근계]]의 (4)의 (i)과 (v)). 따라서 짧은 근 전체는 $\Phi(\mathrm{D}_4)$와 동형인 근계이다.

**4.** 직접 계산하면
$$
\begin{aligned}
T(e_2 - e_3) &= (1, -1, -1, -1) = \alpha_4^\vee, \\
T(e_3 - e_4) &= 2e_4 = \alpha_3^\vee, \\
T(e_4) &= e_3 - e_4 = \alpha_2^\vee, \\
T(\alpha_4) &= e_2 - e_3 = \alpha_1^\vee
\end{aligned}
$$
이다. 곧 $T(\alpha_i) = \alpha_{5-i}^\vee$이다. 도형의 화살표를 뒤집은 다음 번호를 거꾸로 읽으면 다시 $\mathrm{F}_4$라는 것을 벡터로 나타낸 식이다.
:::

:::exercise[행렬식으로 걸러지는 도형과 걸러지지 않는 도형]
도형이 주어지면 [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]]의 (2)의 규칙으로 정수 행렬을 적을 수 있다. 이 행렬이 근계의 카르탕 행렬인지는 따로 따져야 한다.

1. 다음 두 도형의 행렬에 대하여, 곱하면 영벡터가 되는 영벡터 아닌 벡터를 찾아라. 두 도형이 근계의 딘킨 도형이 아님을 결론지어라.
   - 꼭짓점이 $1, \dots, 9$이고 변이 $\{1, 3\}$, $\{2, 4\}$, $\{i, i+1\}$($3 \le i \le 8$)이며 겹수가 모두 $1$인 도형
   - 변이 $\{1, 2\}$(겹수 $1$)와 $\{2, 3\}$(겹수 $3$, 화살표는 $2$에서 $3$으로)인 도형
2. 행렬
   $$
   M = \begin{pmatrix} 2 & -1 & 0 \\ -3 & 2 & -1 \\ 0 & -3 & 2 \end{pmatrix}
   $$
   의 행렬식을 구하고, $M$이 근계의 카르탕 행렬이 아님을 카르탕 행렬과 딘킨 도형의 (3)으로 보여라.
:::

:::solution
**1.** 겹수가 모두 $1$이면 행렬에 $x$를 곱한 벡터의 $i$번째 좌표는 $2x_i$에서 $i$의 이웃 $j$의 $x_j$를 모두 뺀 것이다. 첫째 도형에서
$$
x = (2, 3, 4, 6, 5, 4, 3, 2, 1)
$$
을 잡으면 두 배가 이웃의 합과 같다. 곧 점 $1$에서 $4 = 4$, 점 $2$에서 $6 = 6$, 점 $3$에서 $8 = 2 + 6$, 점 $4$에서 $12 = 3 + 4 + 5$, 점 $5, 6, 7, 8$에서 차례로 $10 = 6 + 4$, $8 = 5 + 3$, $6 = 4 + 2$, $4 = 3 + 1$, 점 $9$에서 $2 = 2$이다.

둘째 도형의 행렬은
$$
\begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -3 & 2 \end{pmatrix}
$$
이고, $x = (1, 2, 3)$을 곱하면 $(2 - 2,\ -1 + 4 - 3,\ -6 + 6) = (0, 0, 0)$이다.

두 행렬은 가역이 아니다. 카르탕 행렬은 가역이므로(카르탕 행렬과 딘킨 도형의 (3)) 두 도형은 근계의 딘킨 도형이 아니다.

**2.** 첫째 행으로 전개하면
$$
\begin{aligned}
\det M &= 2(4 - 3) + (-6 - 0) \\
&= -4
\end{aligned}
$$
이다. $0$이 아니므로 1의 방법으로는 아무 결론도 얻지 못한다.

$M$이 번호 붙인 밑 $\alpha_1, \alpha_2, \alpha_3$의 카르탕 행렬이라 하자. $c_{12} = -1$, $c_{21} = -3$이므로 $\langle \alpha_1, \alpha_1 \rangle = 3\langle \alpha_2, \alpha_2 \rangle$이고, $c_{23} = -1$, $c_{32} = -3$이므로 $\langle \alpha_2, \alpha_2 \rangle = 3\langle \alpha_3, \alpha_3 \rangle$이다(같은 항목의 (1)). $\langle \alpha_3, \alpha_3 \rangle = q$라 하면 길이의 제곱은 차례로 $9q$, $3q$, $q$이다. (3)의 합에 $x = (1, 2, 3)$을 넣자. $Mx$의 좌표는 $2 - 2 = 0$, $-3 + 4 - 3 = -2$, $-6 + 6 = 0$이므로 합은
$$
\begin{aligned}
&9q \cdot 1 \cdot 0 + 3q \cdot 2 \cdot (-2) \\
&\quad + q \cdot 3 \cdot 0 = -12q
\end{aligned}
$$
이다. $q > 0$이므로 이 값은 음수이고 (3)에 어긋난다. 따라서 $M$은 카르탕 행렬이 아니다. 정수 조건과 $\det M \ne 0$만으로는 카르탕 행렬이라고 할 수 없다.
:::
