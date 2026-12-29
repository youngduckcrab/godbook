---
written_by: Claude
status: reviewed
sources:
  - ref: stacks-project-homology
    loc: "Serre subcategories 절, lemma-serre-subcategory-is-kernel(태그 02MS)의 증명, homology.tex:2229–2235 — 문제 '합성의 핵과 여핵을 잇는 완전열'의 여섯 항이 핵 셋과 여핵 셋의 두 완전열로 나뉘어 나온다"
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "4장 4절, Proposition 4.1, p.190 — 문제 '합이 유한 표시인 두 부분가군의 교집합'의 2와 같은 진술이다"
added: 2026-12-29
---

:::exercise[유한 아벨군의 완전열과 원소의 개수]
유한 아벨군을 $\mathbb{Z}$-가군으로 본다.

1. $\varphi : A \to B$가 유한 아벨군 사이의 $\mathbb{Z}$-준동형이면 $|\operatorname{Ker} \varphi| \cdot |B| = |\operatorname{Coker} \varphi| \cdot |A|$임을 보여라. 따라서 $A = B$이면 핵과 여핵의 원소의 개수가 같다.
2. $n \ge 1$이고 $0 \to A_1 \to A_2 \to \cdots \to A_n \to 0$이 유한 아벨군의 완전열이라 하자. $k$가 홀수인 $|A_k|$들의 곱과 $k$가 짝수인 $|A_k|$들의 곱이 같음을 보여라(빈 곱은 $1$이다).
3. $0 \to \mathbb{Z}_2 \to \mathbb{Z}_4 \to G \to \mathbb{Z}_6 \to 0$이 완전하면 $|G|$는 얼마인가? 이런 완전열이 있는 $G$로서 서로 동형이 아닌 것 둘을 찾아라.
:::

:::solution
**1.** [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (2)에 의해 $A/\operatorname{Ker} \varphi \cong \operatorname{Ran} \varphi$이다. $A/\operatorname{Ker} \varphi$의 원소의 개수는 $A$에서 $\operatorname{Ker} \varphi$의 지표이므로 [[lagrange-theorem|라그랑주 정리]]의 (1)에서
$$
|A| = |\operatorname{Ran} \varphi| \cdot |\operatorname{Ker} \varphi|
$$
이다. $\operatorname{Coker} \varphi = B/\operatorname{Ran} \varphi$이므로 같은 정리에서 $|B| = |\operatorname{Coker} \varphi| \cdot |\operatorname{Ran} \varphi|$이다. 두 식에서
$$
\begin{aligned}
&|\operatorname{Ker} \varphi| \cdot |B| \\
&\quad = |\operatorname{Ker} \varphi| \cdot |\operatorname{Coker} \varphi| \cdot |\operatorname{Ran} \varphi| \\
&\quad = |\operatorname{Coker} \varphi| \cdot |A|
\end{aligned}
$$
이다. $A = B$이면 $0$이 아닌 $|A|$로 양변을 나눈다.

**2.** 왼쪽 끝에서 들어오는 준동형을 $\varphi_0$, $A_k$에서 나가는 준동형을 $\varphi_k$라 하고 $r_k = |\operatorname{Ran} \varphi_k|$($0 \le k \le n$)로 두자. $\varphi_0$은 영가군에서 나가고 $\varphi_n$은 영가군으로 들어가므로 $r_0 = r_n = 1$이다. $A_k$에서 완전하므로 $\operatorname{Ker} \varphi_k = \operatorname{Ran} \varphi_{k-1}$이고, 1의 첫 등식에서
$$
|A_k| = r_{k-1}\, r_k \quad (1 \le k \le n)
$$
이다. $1 \le j \le n - 1$인 $j$마다 $r_j$는 $|A_j|$와 $|A_{j+1}|$에 한 번씩 나오고, $j$와 $j + 1$ 가운데 하나는 홀수, 하나는 짝수이다. 따라서 $k$가 홀수인 $|A_k|$들의 곱과 짝수인 $|A_k|$들의 곱은 모두 $r_1 r_2 \cdots r_{n-1}$이다.

**3.** 2에서 $2 \cdot |G| = 4 \cdot 6$이므로 $|G| = 12$이다. 왼쪽 준동형을 $[a]_2$를 $[2a]_4$로 보내는 단사로 두면, 그 상은 $\{[0]_4, [2]_4\}$이다.

- $G = \mathbb{Z}_{12}$: $\mathbb{Z}_4 \to \mathbb{Z}_{12}$를 $[a]_4$를 $[6a]_{12}$로, $\mathbb{Z}_{12} \to \mathbb{Z}_6$을 $[a]_{12}$를 $[a]_6$으로 보내는 준동형으로 둔다. 앞의 것의 핵은 $\{[0]_4, [2]_4\}$이고 상은 $\{[0]_{12}, [6]_{12}\}$이다. 뒤의 것은 전사이고 핵은 $\{[0]_{12}, [6]_{12}\}$이다.
- $G = \mathbb{Z}_2 \oplus \mathbb{Z}_6$: $\mathbb{Z}_4 \to G$를 $[a]_4$를 $([a]_2, [0]_6)$으로, $G \to \mathbb{Z}_6$을 둘째 사영으로 둔다. 앞의 것의 핵은 $\{[0]_4, [2]_4\}$이고 상은 둘째 성분이 $[0]_6$인 원소 전체, 곧 둘째 사영의 핵이다.

둘 다 완전열이다. $\mathbb{Z}_2 \oplus \mathbb{Z}_6$에서는 모든 원소에 $6$을 곱하면 $0$이 되지만 $\mathbb{Z}_{12}$에서는 $6[1]_{12} \ne [0]_{12}$이므로 둘은 동형이 아니다. 완전열의 나머지 항은 $G$의 원소의 개수를 정하지만 $G$를 정하지는 않는다.
:::

:::exercise[뱀 준동형이 0이 아닌 그림]
$f([a]_2) = [4a]_8$, $g([a]_8) = [a]_4$로 정한 짧은 완전열 $0 \to \mathbb{Z}_2 \xrightarrow{f} \mathbb{Z}_8 \xrightarrow{g} \mathbb{Z}_4 \to 0$을 위아래 두 행에 놓고, 세로 준동형 $\alpha$, $\beta$, $\gamma$를 모두 $2$를 곱하는 사상으로 둔 그림을 생각하자.

1. 이 그림이 뱀 그림임을 확인하고, 세 핵과 세 여핵, 뱀 준동형 $\delta$를 구하여라. 여섯 항의 완전열에서 동형사상인 것과 영 준동형인 것을 가려라.
2. $0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$이 $\mathbb{Z}$-가군의 갈라지는 짧은 완전열이고 $n$이 정수라 하자. 이 열을 두 행에 놓고 세로 준동형을 모두 $n$을 곱하는 사상으로 둔 그림에서 뱀 준동형은 영 준동형임을 보여라.
3. 1의 짧은 완전열은 갈라지는가?
:::

:::solution
**1.** $f$와 $g$가 준동형이므로 $2f(x) = f(2x)$, $2g(y) = g(2y)$이고, 이것이 $\beta \circ f = f \circ \alpha$와 $\gamma \circ g = g \circ \beta$이다. 두 행은 짧은 완전열이므로 [[snake-lemma|뱀 보조정리]]의 (a)도 성립한다. 따라서 뱀 그림이다. 핵과 상은 다음과 같다.

- $\alpha$는 영 준동형이다. $\operatorname{Ker} \alpha = \mathbb{Z}_2$, $\operatorname{Coker} \alpha = \mathbb{Z}_2/\{[0]_2\}$이다.
- $\operatorname{Ker} \beta = \{[0]_8, [4]_8\}$, $\operatorname{Ran} \beta = \{[0]_8, [2]_8, [4]_8, [6]_8\}$이고 $\operatorname{Coker} \beta$의 원소는 둘이다.
- $\operatorname{Ker} \gamma = \operatorname{Ran} \gamma = \{[0]_4, [2]_4\}$이고 $\operatorname{Coker} \gamma$의 원소는 둘이다.

$z = [2]_4$의 뱀 준동형의 값을 구하자. $y = [2]_8$이면 $g(y) = z$이고 $\beta(y) = [4]_8 = f([1]_2)$이므로 $([2]_8, [1]_2)$는 $z$의 $\delta$-쌍이다. 뱀 보조정리의 (3)의 (iii)에 의해 $\delta([2]_4)$는 $[1]_2$의 류이고, $\operatorname{Ran} \alpha = \{[0]_2\}$이므로 $0$이 아니다.

여섯 항은 모두 원소가 둘이다. $f_0$은 $[1]_2$를 $[4]_8$로 보내므로 동형사상이고, $g_0([4]_8) = [4]_4 = [0]_4$이므로 $g_0$은 영 준동형이다. $\delta$는 $0$이 아닌 원소를 $0$이 아닌 원소로 보내므로 동형사상이다. $\bar{f}$는 $[1]_2$의 류를 $[4]_8$의 류로 보내는데 $[4]_8 \in \operatorname{Ran} \beta$이므로 영 준동형이다. $\bar{g}$는 $[1]_8$의 류를 $[1]_4$의 류로 보내고 $[1]_4 \notin \operatorname{Ran} \gamma$이므로 동형사상이다. 동형사상과 영 준동형이 번갈아 나온다.

**2.** $s : M'' \to M$이 단면이고 $z \in M''$이 $nz = 0$이라 하자. $y = s(z)$로 두면 $\psi(y) = z$이고
$$
ny = s(nz) = 0 = \varphi(0)
$$
이다. 따라서 $(s(z), 0)$은 $z$의 $\delta$-쌍이고, 뱀 보조정리의 (3)의 (iii)에 의해 $\delta(z) = 0$이다.

**3.** 갈라지지 않는다. 갈라진다면 2에서 $n = 2$로 두어 뱀 준동형이 영 준동형이어야 하는데, 1에서 $\delta([2]_4) \ne 0$이다.
:::

:::exercise[행렬이 제시하는 아벨군에서 나가는 준동형의 개수]
$A = \begin{pmatrix} 2 & 6 \\ 4 & 4 \end{pmatrix}$이고 $M = \operatorname{Coker} A$를 $\mathbb{Z}$-가군이라 하자.

1. $N$이 $\mathbb{Z}$-가군일 때 $\operatorname{ModHom}_{\mathbb{Z}}(M, N)$의 원소와, $4y_1 = 0$이고 $2y_1 + 4y_2 = 0$인 $(y_1, y_2) \in N \oplus N$이 일대일로 대응함을 보여라.
2. $N$이 $\mathbb{Z}$, $\mathbb{Z}_3$, $\mathbb{Z}_4$, $\mathbb{Z}_8$일 때 준동형 $M \to N$의 개수를 구하여라.
3. $M$, $\mathbb{Z}_{16}$, $\mathbb{Z}_4 \oplus \mathbb{Z}_4$ 가운데 어느 둘도 동형이 아님을 준동형의 개수로 보여라.
:::

:::solution
**1.** $x_1$, $x_2$를 $e_1$, $e_2$의 류라 하자. [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 (1)에 의해 $x_1, x_2$는 $M$을 생성하므로, 준동형 $h : M \to N$은 $(h(x_1), h(x_2))$로 정해진다. $A$의 두 열은 $(2, 4)$와 $(6, 4)$이다. 같은 항목의 (1)에 의해 $2x_1 + 4x_2 = 0$, $6x_1 + 4x_2 = 0$이므로 $y_j = h(x_j)$는
$$
2y_1 + 4y_2 = 0, \qquad 6y_1 + 4y_2 = 0
$$
을 만족한다. 거꾸로 이 두 식을 만족하는 $y_1$, $y_2$마다 행렬의 여핵과 제시의 (2)에 의해 $h(x_j) = y_j$인 준동형 $h$가 정확히 하나 있다. 둘째 식에서 첫째 식을 빼면 $4y_1 = 0$이고, $4y_1 = 0$과 첫째 식을 더하면 둘째 식이므로, 두 식은 $4y_1 = 0$, $2y_1 + 4y_2 = 0$과 같은 조건이다.

**2.**

- $N = \mathbb{Z}$: $4y_1 = 0$에서 $y_1 = 0$이고 $4y_2 = 0$에서 $y_2 = 0$이다. 영 준동형 하나뿐이다.
- $N = \mathbb{Z}_3$: $4y_1 = y_1$이므로 $y_1 = [0]$이고 $4y_2 = y_2 = [0]$이다. 하나뿐이다.
- $N = \mathbb{Z}_4$: $4y_1 = 4y_2 = [0]$은 늘 성립하므로 남는 조건은 $2y_1 = [0]$이다. $y_1$은 $[0]$, $[2]$의 둘, $y_2$는 아무 원소나 되므로 $2 \cdot 4 = 8$개이다.
- $N = \mathbb{Z}_8$: $4y_1 = [0]$에서 $y_1 = [2u]$($0 \le u \le 3$)이다. 남는 조건은 $4(u + b) \equiv 0 \pmod 8$, 곧 $u + b$가 짝수인 것이다($y_2 = [b]$). $u$마다 $b$가 넷이므로 $4 \cdot 4 = 16$개이다.

**3.** 동형인 두 가군은 [[module-of-homomorphisms|준동형의 가군]]의 (2)의 (ii)에 의해 같은 가군으로 가는 준동형의 개수가 같다. $\mathbb{Z}_4$로 가는 준동형을 세자. $M$에서는 2에 의해 $8$개이다. $\mathbb{Z}_{16}$에서는 준동형의 가군의 (5)의 (ii)에 의해 $\gcd(16, 4) = 4$개이고, $\mathbb{Z}_4 \oplus \mathbb{Z}_4$에서는 준동형의 가군의 (4)와 (5)의 (ii)에 의해 $4 \cdot 4 = 16$개이다. 세 수가 서로 다르므로 어느 둘도 동형이 아니다.
:::

:::exercise[단면과 여가군의 일대일 대응]
$0 \to M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$이 $R$-가군의 짧은 완전열이라 하자. $M$이 $\operatorname{Ran} \varphi$와 $N$의 내부 직합인 $M$의 부분가군 $N$을 이 문제에서 $\operatorname{Ran} \varphi$의 **짝**이라 부른다.

1. 단면 $s$를 $\operatorname{Ran} s$로 보내는 함수는 단면 전체에서 $\operatorname{Ran} \varphi$의 짝 전체로 가는 전단사임을 보여라.
2. $M = \mathbb{Z}_6 \oplus \mathbb{Z}_4$에서 $\mathbb{Z}_6 \oplus \{[0]_4\}$의 짝을 모두 구하여라.
3. 이 짧은 완전열이 갈라질 때, 짝이 하나뿐인 것은 정확히 $\operatorname{ModHom}_R(M'', M')$이 영가군일 때임을 보여라.
:::

:::solution
**1.** $s$가 단면이면 [[split-exact-sequence|갈라지는 짧은 완전열]]의 (2)의 (i)과 (iii)에 의해 $M$은 $\operatorname{Ran} \varphi$와 $\operatorname{Ran} s$의 내부 직합이므로 $\operatorname{Ran} s$는 짝이다.

(단사) $s$, $s'$이 단면이고 $\operatorname{Ran} s = \operatorname{Ran} s'$이라 하자. $c \in M''$이면 $s(c) = s'(c')$인 $c' \in M''$이 있다. $\psi$를 적용하면 $c = c'$이므로 $s(c) = s'(c)$이다.

(전사) $N$이 짝이라 하자. $\psi$의 $N$으로의 제한 $\psi|_N : N \to M''$의 핵은 $N \cap \operatorname{Ker} \psi = N \cap \operatorname{Ran} \varphi = \{0\}$이다([[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (3)). 또 $M = \operatorname{Ran} \varphi + N$이고 $\psi$가 $\operatorname{Ran} \varphi$의 원소를 $0$으로 보내므로 $\psi(N) = \psi(M) = M''$이다. 따라서 $\psi|_N$은 동형사상이다. $s(c) = (\psi|_N)^{-1}(c)$로 정한 $s : M'' \to M$은 $\psi \circ s = i_{M''}$인 준동형이고 $\operatorname{Ran} s = N$이다.

**2.** $0 \to \mathbb{Z}_6 \xrightarrow{\iota_1} M \xrightarrow{\operatorname{pr}_2} \mathbb{Z}_4 \to 0$은 $\iota_2$를 단면으로 갖는 짧은 완전열이다. 갈라지는 짧은 완전열의 (3)에 의해 단면은 정확히 $t \in \operatorname{ModHom}_{\mathbb{Z}}(\mathbb{Z}_4, \mathbb{Z}_6)$에 대한 $\iota_2 + \iota_1 \circ t$이고, $t$마다 다르다. $t([1]_4) = y$이면 $4y = [0]_6$이고 $y$는 $[0]_6$이나 $[3]_6$이다. 거꾸로 [[module-homomorphism-examples|가군 준동형의 예]]의 (4)에 의해 두 값은 모두 준동형을 준다. 1에 의해 짝은 둘이고, 그것은 $([0]_6, [1]_4)$와 $([3]_6, [1]_4)$가 각각 생성하는 부분가군
$$
\begin{gathered}
\{(0, 0), (0, 1), (0, 2), (0, 3)\}, \\
\{(0, 0), (3, 1), (0, 2), (3, 3)\}
\end{gathered}
$$
이다(류의 기호를 줄여 적었다).

**3.** 단면 $s$를 하나 잡자. 갈라지는 짧은 완전열의 (3)에 의해 단면은 $s + \varphi \circ t$($t \in \operatorname{ModHom}_R(M'', M')$)이고, $\varphi$가 단사이므로 $t$가 다르면 단면도 다르다. 1에 의해 짝도 $t$와 일대일로 대응한다. 따라서 짝이 하나뿐인 것은 정확히 $\operatorname{ModHom}_R(M'', M')$의 원소가 하나뿐일 때이다.
:::

:::exercise[합성의 핵과 여핵을 잇는 완전열]
$\varphi : M \to N$과 $\psi : N \to L$이 $R$-준동형이라 하자.

1. 다음 열이 완전함을 보이고, 뱀 준동형으로 얻은 화살표의 값을 식으로 적어라.
   $$
   \begin{gathered}
   0 \to \operatorname{Ker} \varphi \to \operatorname{Ker}(\psi \circ \varphi) \\
   \to \operatorname{Ker} \psi \to \operatorname{Coker} \varphi \\
   \to \operatorname{Coker}(\psi \circ \varphi) \\
   \to \operatorname{Coker} \psi \to 0
   \end{gathered}
   $$
2. $\psi \circ \varphi$가 동형사상이면 $\varphi$는 단사이고 $\psi$는 전사이며 $\operatorname{Ker} \psi \cong \operatorname{Coker} \varphi$임을 보여라.
3. $R = M = N = L = \mathbb{Z}$이고 $\varphi$, $\psi$가 $0$이 아닌 정수 $a$, $b$를 곱하는 사상일 때 이 열은 무엇이 되는가?
:::

:::solution
**1.** $C = \operatorname{Coker} \varphi$, $\theta = \psi \circ \varphi$로 줄여 쓴다. $\pi : N \to C$를 표준 준동형, $0$을 영가군이라 하고 다음 그림을 보자.
$$
\begin{array}{rcccl}
M & \xrightarrow{\varphi} & N & \xrightarrow{\pi} & C \to 0 \\
\Big\downarrow{\scriptstyle \theta} & & \Big\downarrow{\scriptstyle \psi} & & \Big\downarrow \\
0 \to L & \xrightarrow{i_L} & L & \to & 0
\end{array}
$$
윗행은 [[snake-lemma|뱀 보조정리]]의 (1)의 (iii)에 의해 완전하고, 아랫행은 $i_L$이 동형사상이므로 완전하다. 왼쪽 네모는 $\psi \circ \varphi = i_L \circ (\psi \circ \varphi)$이고 오른쪽 네모는 두 합성이 모두 영 준동형이다. 따라서 뱀 그림이다. 오른쪽 세로 준동형의 핵은 $\operatorname{Coker} \varphi$이고 여핵은 영가군이므로, 뱀 보조정리의 (4)는 다음 열이 완전하다고 말한다.
$$
\begin{gathered}
\operatorname{Ker}(\psi \circ \varphi) \xrightarrow{\varphi_0} \operatorname{Ker} \psi \xrightarrow{\pi_0} \operatorname{Coker} \varphi \\
\xrightarrow{\ \delta\ } \operatorname{Coker}(\psi \circ \varphi) \to \operatorname{Coker} \psi \to 0
\end{gathered}
$$
$\varphi_0$은 $\varphi$의 제한이고 $\pi_0(y) = y + \operatorname{Ran} \varphi$이며, 마지막에서 둘째 화살표는 $w + \operatorname{Ran}(\psi \circ \varphi)$를 $w + \operatorname{Ran} \psi$로 보낸다. $\varphi_0$의 핵은 $\varphi(x) = 0$이고 $\psi(\varphi(x)) = 0$인 $x$ 전체인데 앞의 조건에서 뒤의 조건이 나오므로 $\operatorname{Ker} \varphi$이다. 따라서 포함 함수 $\operatorname{Ker} \varphi \to \operatorname{Ker}(\psi \circ \varphi)$를 왼쪽에 이어 붙이고 그 왼쪽에 $0$을 두어도 완전하다.

$\delta$의 값을 구하자. $y \in N$이면 $\pi(y) = y + \operatorname{Ran} \varphi$이고 $\psi(y) = i_L(\psi(y))$이므로 $(y, \psi(y))$는 $y + \operatorname{Ran} \varphi$의 $\delta$-쌍이다. 따라서
$$
\delta(y + \operatorname{Ran} \varphi) = \psi(y) + \operatorname{Ran}(\psi \circ \varphi)
$$
이다.

**2.** $\operatorname{Ker}(\psi \circ \varphi)$와 $\operatorname{Coker}(\psi \circ \varphi)$가 영가군이다. 1의 열에서 $\operatorname{Ker} \varphi$는 영가군으로 단사로 들어가고, $\operatorname{Coker} \psi$는 영가군에서 오는 전사의 상이므로, 둘 다 영가군이다. 따라서 $\varphi$는 단사이고 $\psi$는 전사이다. 남는 것은 완전열 $0 \to \operatorname{Ker} \psi \to \operatorname{Coker} \varphi \to 0$이고, [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 (1)의 (iii)에 의해 가운데 화살표는 동형사상이다.

**3.** 세 핵은 모두 $\{0\}$이고 세 여핵은 $\mathbb{Z}/a\mathbb{Z}$, $\mathbb{Z}/ab\mathbb{Z}$, $\mathbb{Z}/b\mathbb{Z}$이다. 1의 열은 짧은 완전열
$$
0 \to \mathbb{Z}/a\mathbb{Z} \to \mathbb{Z}/ab\mathbb{Z} \to \mathbb{Z}/b\mathbb{Z} \to 0
$$
이고, 첫 준동형은 $y + a\mathbb{Z}$를 $by + ab\mathbb{Z}$로, 둘째 준동형은 $w + ab\mathbb{Z}$를 $w + b\mathbb{Z}$로 보낸다.
:::

:::exercise[합이 유한 표시인 두 부분가군의 교집합]
$N_1$, $N_2$가 $R$-가군 $M$의 부분가군이라 하자.

1. $x$를 $(x, -x)$로 보내는 $j : N_1 \cap N_2 \to N_1 \oplus N_2$와 $(x, y)$를 $x + y$로 보내는 $s : N_1 \oplus N_2 \to N_1 + N_2$로 $0 \to N_1 \cap N_2 \xrightarrow{j} N_1 \oplus N_2 \xrightarrow{s} N_1 + N_2 \to 0$이 짧은 완전열임을 보여라.
2. $N_1$과 $N_2$가 유한생성이고 $N_1 + N_2$가 유한 표시이면 $N_1 \cap N_2$는 유한생성임을 보여라.
3. $N_1$과 $N_2$가 유한 표시이고 $N_1 \cap N_2$가 유한생성이면 $N_1 + N_2$는 유한 표시임을 보여라.
4. $I$, $J$가 $R$의 유한생성 아이디얼이고 $I + J = R$이면 $I \cap J$는 유한생성이고, $R$-가군 $R/(I \cap J)$는 유한 표시임을 보여라. ($R$에 극대 조건을 가정하지 않는다.)
:::

:::solution
**1.** 두 함수가 준동형인 것은 성분마다 확인된다. $j(x) = (0, 0)$이면 $x = 0$이므로 $j$는 단사이고, $N_1 + N_2$의 정의에서 $s$는 전사이다. $s(x, y) = 0$이면 $y = -x$이고, $x \in N_1$이며 $x = -y \in N_2$이므로 $(x, y) = j(x)$이다. 거꾸로 $s(j(x)) = x - x = 0$이다. 따라서 $\operatorname{Ran} j = \operatorname{Ker} s$이다.

**2.** $0 \to N_1 \to N_1 \oplus N_2 \to N_2 \to 0$(포함 $\iota_1$과 사영 $\operatorname{pr}_2$)은 짧은 완전열이므로 [[finitely-presented-module|유한 표시 가군]]의 (3)의 (i)에 의해 $N_1 \oplus N_2$는 유한생성이다. 1의 짧은 완전열에서 오른쪽 끝이 유한 표시이고 가운데가 유한생성이므로, 유한 표시 가군의 (3)의 (v)에 의해 왼쪽 끝 $N_1 \cap N_2$는 유한생성이다.

**3.** 유한 표시 가군의 (5)에 의해 $N_1 \oplus N_2$는 유한 표시이다. 1의 짧은 완전열에서 왼쪽 끝이 유한생성이므로 유한 표시 가군의 (3)의 (iv)에 의해 $N_1 + N_2$는 유한 표시이다.

**4.** $M = R$, $N_1 = I$, $N_2 = J$로 두자. $I + J = R$는 유한 표시 가군의 (6)의 (i)에 의해 유한 표시이므로 2에 의해 $I \cap J$는 유한생성이다. 그러면 유한 표시 가군의 (6)의 (ii)에 의해 $R/(I \cap J)$는 유한 표시이다.
:::

:::exercise[가운데가 양 끝의 직합과 동형인데 갈라지지 않는 열]
$\mathbb{Z}$-가군만 생각한다. $\mathbb{Z}_2[X]$는 다항식환의 덧셈군이다.

1. $M = \mathbb{Z} \oplus \mathbb{Z}_2[X]$라 하고 $\varphi : \mathbb{Z} \to M$을 $\varphi(x) = (2x, 0)$, $\psi : M \to \mathbb{Z}_2[X]$를 $\psi(a, f) = [a] + Xf$로 정하자($[a]$는 상수 다항식이다). $0 \to \mathbb{Z} \xrightarrow{\varphi} M \xrightarrow{\psi} \mathbb{Z}_2[X] \to 0$이 짧은 완전열임을 보여라.
2. 이 짧은 완전열이 갈라지지 않음을 보여라. 가운데는 양 끝의 직합인데도 그렇다.
3. $0 \to L' \xrightarrow{\varphi} L \xrightarrow{\psi} L'' \to 0$이 유한 아벨군의 짧은 완전열이고 $L \cong L' \oplus L''$이라 하자. 이 짧은 완전열은 갈라짐을 보여라.
:::

:::solution
**1.** $\varphi$와 $\psi$는 덧셈을 보존하므로 $\mathbb{Z}$-준동형이고 $\varphi$는 단사이다. $p \in \mathbb{Z}_2[X]$의 상수항이 $c$이면 [[polynomial-ring|다항식환]]의 (4)의 (i)과 (5)의 (ii)에 의해 $p = c + Xf$인 $f$가 있고, $c = [a]$인 정수 $a$를 잡으면 $\psi(a, f) = p$이다. 따라서 $\psi$는 전사이다. $\psi(a, f) = 0$이면 상수항에서 $[a] = [0]$이고, $n \ge 1$인 $n$차 계수가 $\operatorname{coef}_{n-1}(f)$이므로 $f = 0$이다. 곧 $\operatorname{Ker} \psi$는 $a$가 짝수인 $(a, 0)$ 전체이고 $\operatorname{Ran} \varphi$와 같다.

**2.** 갈라진다면 [[split-exact-sequence|갈라지는 짧은 완전열]]의 (1)에 의해 $r \circ \varphi = i_{\mathbb{Z}}$인 준동형 $r : M \to \mathbb{Z}$가 있다. 그러면
$$
1 = r(\varphi(1)) = r(2, 0) = 2\,r(1, 0)
$$
이 되어 $1$이 짝수가 된다. 이것은 거짓이므로 갈라지지 않는다.

**3.** $\operatorname{ModHom}_{\mathbb{Z}}$를 $H$로 줄여 쓰자. 유한집합 사이의 함수는 유한 개이므로 $H(L'', L')$, $H(L'', L)$, $H(L'', L'')$은 유한 아벨군이다. [[left-exactness-of-hom|준동형 가군의 왼쪽 완전성]]의 (2)에 의해
$$
\begin{aligned}
0 &\to H(L'', L') \xrightarrow{\varphi_*} H(L'', L) \\
&\xrightarrow{\psi_*} H(L'', L'')
\end{aligned}
$$
은 완전하다. $\operatorname{Ker} \psi_* = \operatorname{Ran} \varphi_*$의 원소는 $|H(L'', L')|$개이므로, [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (2)와 [[lagrange-theorem|라그랑주 정리]]의 (1)에서
$$
|H(L'', L)| = |H(L'', L')| \cdot |\operatorname{Ran} \psi_*|
$$
이다. 한편 $L \cong L' \oplus L''$이므로 [[module-of-homomorphisms|준동형의 가군]]의 (2)의 (ii)와 (4)에 의해 $|H(L'', L)| = |H(L'', L')| \cdot |H(L'', L'')|$이다. 두 식을 견주면 $|\operatorname{Ran} \psi_*| = |H(L'', L'')|$이고, 유한집합이므로 $\psi_*$는 전사이다. 따라서 $\psi \circ s = i_{L''}$인 $s \in H(L'', L)$이 있고, 이것이 단면이다. 1의 열에서는 원소의 개수를 셀 수 없어 이 논법을 쓸 수 없다.
:::
