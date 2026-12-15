---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-15
---

:::exercise[처음 돌아오는 치환의 계산]
$X = \{1, 2, \dots, 9\}$의 치환 $\sigma = (1\ 4\ 6\ 2)(3\ 8\ 7\ 5)$를 생각하자($9$는 $\sigma$의 고정점이다). $A = \{1, 2, 3, 6, 7\}$이라 하자.

1. $x \in A$마다 $t_A(x)$와 $\sigma_{\downarrow A}(x)$를 구하고, $\sigma_{\downarrow A}$를 순환치환의 곱으로 적어라.
2. $(\sigma^{-1})_{\downarrow A}$를 구하고, 그것이 $\sigma_{\downarrow A}$의 역치환임을 확인하라.
3. $(\sigma_{\downarrow A})^2(1)$을 구하고, 그것이 $\sigma^s(1)$과 같은 $s$를 찾아 [[first-return-permutation|처음 돌아오는 치환]]의 (3)의 두 등식을 확인하라.
4. $\sigma$의 궤도와 $\sigma_{\downarrow A}$의 궤도를 모두 구하고 그 개수를 비교하라.
5. $B = \{1, 2\}$일 때 $(\sigma_{\downarrow A})_{\downarrow B}$와 $\sigma_{\downarrow B}$를 구하라.
:::

:::solution
아래에서 화살표 $x \to y$는 그 치환이 $x$를 $y$로 보낸다는 뜻이다. $\sigma$는 $1 \to 4 \to 6 \to 2 \to 1$, $3 \to 8 \to 7 \to 5 \to 3$, $9 \to 9$이다.

1. [[first-return-permutation|처음 돌아오는 치환]]의 정의대로 $\sigma$를 되풀이하여 처음 $A$에 들어오는 곳을 찾는다.
   - $\sigma(1) = 4 \notin A$, $\sigma^2(1) = 6 \in A$이므로 $t_A(1) = 2$, $\sigma_{\downarrow A}(1) = 6$.
   - $\sigma(6) = 2 \in A$이므로 $t_A(6) = 1$, $\sigma_{\downarrow A}(6) = 2$.
   - $\sigma(2) = 1 \in A$이므로 $t_A(2) = 1$, $\sigma_{\downarrow A}(2) = 1$.
   - $\sigma(3) = 8 \notin A$, $\sigma^2(3) = 7 \in A$이므로 $t_A(3) = 2$, $\sigma_{\downarrow A}(3) = 7$.
   - $\sigma(7) = 5 \notin A$, $\sigma^2(7) = 3 \in A$이므로 $t_A(7) = 2$, $\sigma_{\downarrow A}(7) = 3$.

   처음 돌아오는 치환의 (1)의 (iii)에 의해 이 값들이 $t_A$와 $\sigma_{\downarrow A}$의 값이다. 따라서 $A$의 치환으로 $\sigma_{\downarrow A} = (1\ 6\ 2)(3\ 7)$이다.

2. $\sigma^{-1}$은 $1 \to 2 \to 6 \to 4 \to 1$, $3 \to 5 \to 7 \to 8 \to 3$, $9 \to 9$이다. 같은 방법으로 $(\sigma^{-1})_{\downarrow A}$는 $1 \to 2$, $2 \to 6$, $6 \to 1$($\sigma^{-1}(6) = 4 \notin A$, $\sigma^{-2}(6) = 1$), $3 \to 7$($\sigma^{-1}(3) = 5 \notin A$), $7 \to 3$($\sigma^{-1}(7) = 8 \notin A$)이므로 $(1\ 2\ 6)(3\ 7)$이다. $\sigma_{\downarrow A}$를 먼저 하고 이것을 하면 $1 \to 6 \to 1$, $6 \to 2 \to 6$, $2 \to 1 \to 2$, $3 \to 7 \to 3$, $7 \to 3 \to 7$이고, 반대 차례로 해도 같으므로 두 치환은 서로의 역치환이다. 이것은 처음 돌아오는 치환의 (2)와 맞는다.

3. $(\sigma_{\downarrow A})^2(1) = \sigma_{\downarrow A}(6) = 2$이고 $\sigma^3(1) = 2$이므로 $s = 3$이다. 이때
   $$
   \begin{gathered}
   \{\sigma^n(1) : 1 \le n \le 3\} \cap A \\
   = \{4, 6, 2\} \cap A = \{6, 2\}, \\
   \{(\sigma_{\downarrow A})^j(1) : 1 \le j \le 2\} \\
   = \{6, 2\}
   \end{gathered}
   $$
   이어서 처음 돌아오는 치환의 (3)의 두 등식이 $i = 2$, $s = 3$에서 성립한다.

4. $\sigma$의 궤도는 $\{1, 4, 6, 2\}$, $\{3, 8, 7, 5\}$, $\{9\}$의 셋이고, $\sigma_{\downarrow A}$의 궤도는 $\{1, 6, 2\}$, $\{3, 7\}$의 둘이다. 처음 돌아오는 치환의 (4)대로 $\sigma_{\downarrow A}$의 궤도는 $A$와 만나는 $\sigma$의 궤도 $\{1, 4, 6, 2\}$, $\{3, 8, 7, 5\}$와 $A$의 교집합이고, $A$와 만나지 않는 궤도 $\{9\}$에 대응하는 것은 없다. 그래서 궤도가 하나 적다.

5. $\sigma_{\downarrow A}$에서 $1 \to 6 \notin B$, $6 \to 2 \in B$이므로 $(\sigma_{\downarrow A})_{\downarrow B}(1) = 2$이고, $2 \to 1 \in B$이므로 $(\sigma_{\downarrow A})_{\downarrow B}(2) = 1$이다. 곧 $(\sigma_{\downarrow A})_{\downarrow B} = (1\ 2)$이다. $\sigma$에서 $1 \to 4 \to 6 \to 2$이고 $4, 6 \notin B$이므로 $\sigma_{\downarrow B}(1) = 2$, $\sigma(2) = 1$이므로 $\sigma_{\downarrow B}(2) = 1$이다. 두 치환이 같은 것은 처음 돌아오는 치환의 (5)와 맞는다.
:::

:::exercise[삼각 기둥의 회전계와 면]
$V = \{1, 2, \dots, 6\}$이고
$$
\begin{aligned}
E = \{&\{1, 2\}, \{2, 3\}, \{3, 1\}, \\
&\{4, 5\}, \{5, 6\}, \{6, 4\}, \\
&\{1, 4\}, \{2, 5\}, \{3, 6\}\}
\end{aligned}
$$
인 그래프 $G = (V, E)$의 다트 위에서 $\rho$를
$$
\begin{gathered}
(1, 2) \to (1, 3) \to (1, 4), \\
(2, 3) \to (2, 1) \to (2, 5), \\
(3, 1) \to (3, 2) \to (3, 6), \\
(4, 6) \to (4, 5) \to (4, 1), \\
(5, 4) \to (5, 6) \to (5, 2), \\
(6, 5) \to (6, 4) \to (6, 3)
\end{gathered}
$$
로 정한다(화살표는 $\rho$가 왼쪽의 다트를 오른쪽의 다트로 보낸다는 뜻이고, $\rho$는 줄마다 마지막 다트를 그 줄의 첫 다트로 보낸다).

1. $\rho$가 $G$의 회전계임을 보여라.
2. $(G, \rho)$의 면을 모두 구하고, 면의 길이의 합이 $2|E|$임을 확인하라.
3. $\rho$가 $G$의 평면 회전계임을 보여라.
:::

:::solution
1. 모든 꼭짓점의 차수는 $3$이고, [[rotation-system|다트와 회전계]]의 (1)의 (iii)에 의해 $D_G(v)$는 꼬리가 $v$인 다트 셋이다. 위의 여섯 줄은 각각 $D_G(v)$의 세 다트를 차례로 돌며 다트 $18$개를 한 번씩 나타내므로 $\rho$는 $D_G$의 치환이고, 줄마다 그 세 다트가 $\rho$의 궤도이다. $G$에는 고립된 꼭짓점이 없으므로 회전계의 정의에 의해 $\rho$는 $G$의 회전계이다.

2. [[faces-of-a-rotation-system|회전계의 면]]의 정의 $\varphi_\rho(u, w) = \rho(w, u)$로 계산하면 다음 다섯 사슬을 얻는다(들여 쓴 줄은 앞 줄에 이어진다).
   $$
   \begin{aligned}
   &(1, 2) \to (2, 5) \to (5, 4) \\
   &\quad \to (4, 1) \to (1, 2), \\
   &(2, 1) \to (1, 3) \to (3, 2) \\
   &\quad \to (2, 1), \\
   &(2, 3) \to (3, 6) \to (6, 5) \\
   &\quad \to (5, 2) \to (2, 3), \\
   &(3, 1) \to (1, 4) \to (4, 6) \\
   &\quad \to (6, 3) \to (3, 1), \\
   &(4, 5) \to (5, 6) \to (6, 4) \\
   &\quad \to (4, 5)
   \end{aligned}
   $$
   예를 들어 첫 사슬은 $\varphi_\rho(1, 2) = \rho(2, 1) = (2, 5)$, $\varphi_\rho(2, 5) = \rho(5, 2) = (5, 4)$, $\varphi_\rho(5, 4) = \rho(4, 5) = (4, 1)$, $\varphi_\rho(4, 1) = \rho(1, 4) = (1, 2)$이다. 다섯 사슬은 다트 $18$개를 한 번씩 나타내므로, [[orbits-of-a-permutation|치환의 궤도]]의 (2)에 의해 면은 이 다섯 사슬의 다트의 집합이다. 길이는 $4, 3, 4, 4, 3$이고 합은 $18 = 2 \cdot 9 = 2|E|$이다. 이것은 회전계의 면의 (4)의 (i)과 맞는다.

3. $G$에는 고립된 꼭짓점이 없으므로 $F(G, \rho) = 5$이다. 걸음 $1, 2, 3, 6, 5, 4$가 모든 꼭짓점을 지나므로 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)에 의해 $G$는 연결 그래프이고 $|\mathcal{C}_G| = 1$이다. 따라서
   $$
   \begin{aligned}
   \operatorname{def}(G, \rho) &= 2 \cdot 1 - (6 - 9 + 5) \\
   &= 0
   \end{aligned}
   $$
   이고, [[planar-rotation-system|평면 회전계]]의 정의에 의해 $\rho$는 $G$의 평면 회전계이다.
:::

:::exercise[궤도 하나 안의 집합으로 내린 치환]
$X$가 유한집합이고 $\sigma \in S_X$이며 $A$가 $X$의 공집합이 아닌 부분집합이라 하자. 다음 두 조건이 서로 같음을 보여라.

- (i) $|A| \ge 2$이고, $A \subseteq O_\sigma(x)$인 $x \in X$가 있다.
- (ii) $\sigma_{\downarrow A}$는 길이가 $|A|$인 순환치환이다.
:::

:::solution
*(i) ⇒ (ii).* $A \subseteq O = O_\sigma(x)$라 하자. $y \in A$이면 $y \in O$이므로 [[orbits-of-a-permutation|치환의 궤도]]의 (2)에 의해 $O_\sigma(y) = O$이고, [[first-return-permutation|처음 돌아오는 치환]]의 (4)에 의해
$$
O_{\sigma_{\downarrow A}}(y) = O_\sigma(y) \cap A = O \cap A = A
$$
이다. 곧 $\sigma_{\downarrow A}$의 궤도는 $A$ 하나뿐이고, $|A| \ge 2$이므로 서로 다른 두 원소를 갖는다. $A$는 유한집합이므로 [[cycle-permutation|순환치환]]의 (8)에 의해 $\sigma_{\downarrow A}$는 순환치환이고, 그 길이는 그 궤도 $A$의 원소의 개수 $|A|$이다.

*(ii) ⇒ (i).* $\sigma_{\downarrow A}$가 길이 $|A|$인 순환치환이면 순환치환의 정의에 의해 $|A| \ge 2$이다. 순환치환의 (8)에 의해 $\sigma_{\downarrow A}$의 궤도 가운데 서로 다른 두 원소를 갖는 것은 정확히 하나이고 그 궤도 $O'$은 원소가 $|A|$개이다. $O' \subseteq A$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $O' = A$이다. $x \in A$를 하나 잡으면 $x \in O'$이므로 치환의 궤도의 (2)에 의해 $O_{\sigma_{\downarrow A}}(x) = A$이고, 처음 돌아오는 치환의 (4)에 의해 $A = O_\sigma(x) \cap A \subseteq O_\sigma(x)$이다.

예를 들어 앞 문제의 $\sigma = (1\ 4\ 6\ 2)(3\ 8\ 7\ 5)$에서 $A = \{1, 2, 6\}$이면 (i)이 성립하고 $\sigma_{\downarrow A} = (1\ 6\ 2)$이지만, $A = \{1, 2, 3, 6, 7\}$은 두 궤도와 만나므로 (i)이 성립하지 않고 $\sigma_{\downarrow A} = (1\ 6\ 2)(3\ 7)$은 순환치환이 아니다.
:::

:::exercise[역치환으로 도는 회전계]
$G = (V, E)$가 그래프이고 $\rho$가 $G$의 회전계라 하자. 함수 $r : D_G \to D_G$를 $r(u, w) = (w, u)$로 정한다.

1. $\rho^{-1}$도 $G$의 회전계임을 보여라.
2. $\varphi = \varphi_\rho$, $\psi = \varphi_{\rho^{-1}}$이라 하면 $r \circ \psi \circ r = \varphi^{-1}$임을 보여라.
3. $(G, \rho^{-1})$의 면 $O$마다 $r(O)$는 $(G, \rho)$의 면이고 $|r(O)| = |O|$이며, $O$에 $r(O)$를 대응시키는 함수는 $\operatorname{Orb}(\psi)$에서 $\operatorname{Orb}(\varphi)$로의 전단사임을 보여라. 따라서 $F(G, \rho^{-1}) = F(G, \rho)$이다.
:::

:::solution
[[rotation-system|다트와 회전계]]의 (1)의 (i)에 의해 $r$의 값은 $D_G$의 원소이고, $r(r(d)) = d$이므로 $r \circ r$는 항등함수이며 $r$은 전단사이다.

1. $\rho^{-1} \in S_{D_G}$이다. $v \in V - I_G$이면 회전계의 정의에 의해 $D_G(v) = O_\rho(d)$인 다트 $d$가 있고, [[orbits-of-a-permutation|치환의 궤도]]의 (3)에 의해 $O_{\rho^{-1}}(d) = O_\rho(d) = D_G(v)$이다. 따라서 $\rho^{-1}$은 $G$의 회전계이다.

2. 면 치환의 정의에 의해 모든 $d$에서 $\psi(d) = \rho^{-1}(r(d))$, 곧 $\psi = \rho^{-1} \circ r$이다. [[faces-of-a-rotation-system|회전계의 면]]의 (1)의 (i)에 의해, $\rho^{-1}(d) = (x, y)$이면 $\varphi^{-1}(d) = (y, x) = r(\rho^{-1}(d))$이므로 $\varphi^{-1} = r \circ \rho^{-1}$이다. 따라서
   $$
   \begin{aligned}
   r \circ \psi \circ r &= r \circ \rho^{-1} \circ r \circ r \\
   &= r \circ \rho^{-1} = \varphi^{-1}
   \end{aligned}
   $$
   이다. 양변의 역함수를 잡으면 $r^{-1} = r$이므로 $r \circ \psi^{-1} \circ r = \varphi$, 곧 $r \circ \varphi \circ r = \psi^{-1}$이다. 따라서 두 회전계 $\rho$와 $\rho^{-1}$의 자리를 바꾸어도($(\rho^{-1})^{-1} = \rho$) 같은 꼴의 등식이 성립한다.

3. *면을 면으로.* $d \in D_G$이고 $k = |O_\psi(d)|$라 하자. $0$ 이상인 정수 $i$에서 $r(\psi^i(d)) = \varphi^{-i}(r(d))$이다. $i = 0$이면 분명하고, $i$에서 성립하면 2에 의해
   $$
   \begin{aligned}
   &r(\psi^{i+1}(d)) \\
   &= (r \circ \psi \circ r)\bigl(r(\psi^i(d))\bigr) \\
   &= \varphi^{-1}\bigl(\varphi^{-i}(r(d))\bigr)
   \end{aligned}
   $$
   이기 때문이다. 치환의 궤도의 (6)의 (ii)에 의해 $O_\psi(d) = \{\psi^i(d) : 0 \le i \le k - 1\}$이므로 $r(O_\psi(d))$의 원소는 모두 $\varphi^{-1}$의 거듭제곱의 $r(d)$에서의 값이고, 치환의 궤도의 (1)과 (3)에 의해 $r(O_\psi(d)) \subseteq O_{\varphi^{-1}}(r(d)) = O_\varphi(r(d))$이다. 2의 끝에서 본 대로 $\rho$와 $\rho^{-1}$의 자리를 바꾸어 같은 논법을 쓰면 모든 $d'$에서 $r(O_\varphi(d')) \subseteq O_\psi(r(d'))$이다. $d' = r(d)$로 두고 양변에 $r$을 쓰면 $O_\varphi(r(d)) \subseteq r(O_\psi(d))$이다. 따라서
   $$
   r(O_\psi(d)) = O_\varphi(r(d))
   $$
   이다. 곧 $(G, \rho^{-1})$의 면의 $r$에 의한 상은 $(G, \rho)$의 면이고, $r$이 단사이므로 $|r(O)| = |O|$이다.

   *전단사.* $r(O) = r(O')$이면 양변에 $r$을 쓰면 $O = O'$이므로 단사이다. $(G, \rho)$의 면 $O_\varphi(d')$은 위의 등식에 의해 $r(O_\psi(r(d')))$이므로 전사이다. 따라서 $|\operatorname{Orb}(\psi)| = |\operatorname{Orb}(\varphi)|$이고, $I_G$는 두 경우에 같으므로 면의 개수의 정의에 의해 $F(G, \rho^{-1}) = F(G, \rho)$이다.
:::

:::exercise[결손의 홀짝과 면의 개수의 범위]
1. $G = (V, E)$가 그래프이고 $\rho$가 $G$의 회전계이면 $\operatorname{def}(G, \rho)$는 짝수임을 $|E|$에 대한 귀납으로 보여라.
2. $G$가 연결 그래프이면 $1 \le F(G, \rho) \le |E| - |V| + 2$이고, $F(G, \rho) - |V| - |E|$는 짝수임을 보여라.
3. $V = \{1, 2, 3, 4, 5\}$이고 $E = \{\{a, b\} : a \in \{1, 2\},\ b \in \{3, 4, 5\}\}$인 그래프 $K$에 대하여, 회전계 $\rho$에서 $F(K, \rho)$가 가질 수 있는 값은 $1$과 $3$뿐임을 보이고, 두 값이 모두 나오는 회전계를 하나씩 적어라.
:::

:::solution
1. $0$ 이상인 정수 $m$마다 "변이 $m$개인 모든 그래프의 모든 회전계에서 결손이 짝수이다"를 $P(m)$이라 하고 [[mathematical-induction|수학적 귀납법]]으로 증명한다.

   *$m = 0$.* $E = \emptyset$이면 [[faces-of-a-rotation-system|회전계의 면]]의 (1)의 (iv)에 의해 $F(G, \rho) = |V|$이고, [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)에 의해 모든 연결 성분이 원소 하나라 $|\mathcal{C}_G| = |V|$이다. 따라서 $\operatorname{def}(G, \rho) = 2|V| - (|V| - 0 + |V|) = 0$이다.

   *귀납 단계.* $P(m)$이 참이고 $G$가 변이 $m + 1$개이며 $e \in E$라 하자. $\rho'$을 $\rho$를 $G - e$로 내린 회전계라 하면([[deleting-an-edge-in-a-rotation-system|회전계에서 변 지우기]]) $G - e$는 변이 $m$개이므로 $\operatorname{def}(G - e, \rho')$은 짝수이다. [[euler-inequality-for-rotation-systems|회전계의 오일러 부등식]]의 (2)에 의해 $\operatorname{def}(G, \rho)$는 $\operatorname{def}(G - e, \rho') + 2$이거나 $\operatorname{def}(G - e, \rho')$이므로 짝수이다.

2. 연결 그래프이므로 $|\mathcal{C}_G| = 1$이다. 오일러 부등식의 (1)의 (iii)에 의해 $1 \le F(G, \rho)$이고, (4)에 의해 $0 \le \operatorname{def}(G, \rho) = 2 - |V| + |E| - F(G, \rho)$이므로 $F(G, \rho) \le |E| - |V| + 2$이다. 또
   $$
   \begin{aligned}
   &F(G, \rho) - |V| - |E| \\
   &= 2 - 2|V| - \operatorname{def}(G, \rho)
   \end{aligned}
   $$
   이고 1에 의해 오른쪽은 짝수이다.

3. *가능한 값.* 걸음 $3, 1, 4, 2, 5$가 모든 꼭짓점을 지나므로 $K$는 연결 그래프이고 $|V| = 5$, $|E| = 6$이다. 2에 의해 $1 \le F(K, \rho) \le 3$이고 $F(K, \rho) - 11$은 짝수이므로 $F(K, \rho)$는 홀수, 곧 $1$이나 $3$이다.

   *회전계 둘.* $3, 4, 5$의 차수는 $2$이므로 [[rotation-system|다트와 회전계]]의 (4)의 (ii)에 의해 회전계는 그 꼭짓점에서 두 다트를 맞바꾼다. $1$과 $2$에서는 다음 두 가지로 정한다. 두 경우 모두 꼭짓점마다 $D_K(v)$를 돌므로 회전계이다(아래에서 들여 쓴 줄은 앞 줄에 이어진다).
   $$
   \begin{aligned}
   &\rho_1 : (1, 3) \to (1, 4) \to (1, 5) \\
   &\quad \to (1, 3), \\
   &(2, 3) \to (2, 4) \to (2, 5) \\
   &\quad \to (2, 3); \\
   &\rho_3 : (1, 3) \to (1, 4) \to (1, 5) \\
   &\quad \to (1, 3), \\
   &(2, 5) \to (2, 4) \to (2, 3) \\
   &\quad \to (2, 5)
   \end{aligned}
   $$
   $\varphi_{\rho_1}$을 $(1, 3)$에서 따라가면
   $$
   \begin{aligned}
   &(1, 3) \to (3, 2) \to (2, 4) \\
   &\quad \to (4, 1) \to (1, 5) \\
   &\quad \to (5, 2) \to (2, 3) \\
   &\quad \to (3, 1) \to (1, 4) \\
   &\quad \to (4, 2) \to (2, 5) \\
   &\quad \to (5, 1) \to (1, 3)
   \end{aligned}
   $$
   이다. 예를 들어 $\varphi_{\rho_1}(3, 2) = \rho_1(2, 3) = (2, 4)$, $\varphi_{\rho_1}(4, 1) = \rho_1(1, 4) = (1, 5)$이다. 이 면이 다트 $12$개를 모두 품으므로 면은 하나이고 $F(K, \rho_1) = 1$이다. $\varphi_{\rho_3}$을 따라가면
   $$
   \begin{aligned}
   &(1, 3) \to (3, 2) \to (2, 5) \\
   &\quad \to (5, 1) \to (1, 3), \\
   &(3, 1) \to (1, 4) \to (4, 2) \\
   &\quad \to (2, 3) \to (3, 1), \\
   &(4, 1) \to (1, 5) \to (5, 2) \\
   &\quad \to (2, 4) \to (4, 1)
   \end{aligned}
   $$
   이다. 예를 들어 $\varphi_{\rho_3}(3, 2) = \rho_3(2, 3) = (2, 5)$, $\varphi_{\rho_3}(4, 2) = \rho_3(2, 4) = (2, 3)$이다. 세 사슬이 다트 $12$개를 한 번씩 나타내므로 $F(K, \rho_3) = 3$이다. $\operatorname{def}(K, \rho_3) = 2 - (5 - 6 + 3) = 0$이므로 $\rho_3$은 평면 회전계이고, $\operatorname{def}(K, \rho_1) = 2 - (5 - 6 + 1) = 2$이다.
:::

:::exercise[나비 모양 그래프의 면을 따라 도는 닫힌 걸음]
$V = \{1, 2, 3, 4, 5\}$이고 $E = \{\{1, 2\}, \{2, 3\}, \{3, 1\}, \{1, 4\}, \{4, 5\}, \{5, 1\}\}$인 그래프 $G = (V, E)$를 생각하자. $\rho$는 $1$에서 $(1, 2) \to (1, 3) \to (1, 4) \to (1, 5) \to (1, 2)$로 돌고, 차수가 $2$인 나머지 꼭짓점에서는 두 다트를 맞바꾸는 회전계라 하자.

1. $(G, \rho)$의 면을 모두 구하고 $\rho$가 평면 회전계임을 보여라.
2. 길이가 가장 긴 면을 따라 도는 닫힌 걸음([[faces-of-a-rotation-system|회전계의 면]]의 (2)의 (ii))은 사이클이 아님을 보여라. 평면 회전계에서도, 모든 꼭짓점의 차수가 $2$ 이상이어도, 면을 따라 도는 닫힌 걸음이 사이클이 아닐 수 있다.
:::

:::solution
1. 꼭짓점마다 $D_G(v)$를 도므로 $\rho$는 회전계이다([[rotation-system|다트와 회전계]]의 정의와 (4)의 (ii)). $\varphi_\rho(u, w) = \rho(w, u)$를 따라가면 다음 세 사슬을 얻는다(들여 쓴 줄은 앞 줄에 이어진다).
   $$
   \begin{aligned}
   &(1, 2) \to (2, 3) \to (3, 1) \\
   &\quad \to (1, 4) \to (4, 5) \\
   &\quad \to (5, 1) \to (1, 2), \\
   &(2, 1) \to (1, 3) \to (3, 2) \\
   &\quad \to (2, 1), \\
   &(4, 1) \to (1, 5) \to (5, 4) \\
   &\quad \to (4, 1)
   \end{aligned}
   $$
   예를 들어 $\varphi_\rho(3, 1) = \rho(1, 3) = (1, 4)$, $\varphi_\rho(5, 1) = \rho(1, 5) = (1, 2)$, $\varphi_\rho(2, 1) = \rho(1, 2) = (1, 3)$이다. 세 사슬이 다트 $12$개를 한 번씩 나타내므로 [[orbits-of-a-permutation|치환의 궤도]]의 (2)에 의해 면은 이 셋이고 길이는 $6, 3, 3$이다. 고립된 꼭짓점이 없어 $F(G, \rho) = 3$이고, 걸음 $2, 3, 1, 4, 5$가 모든 꼭짓점을 지나 $G$는 연결 그래프이므로([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5))
   $$
   \operatorname{def}(G, \rho) = 2 - (5 - 6 + 3) = 0
   $$
   이다. 따라서 $\rho$는 평면 회전계이다([[planar-rotation-system|평면 회전계]]의 정의).

2. 길이 $6$인 면 $O$와 $d = (1, 2)$에 회전계의 면의 (2)를 쓰면, $d_i = \varphi_\rho^i(d)$의 꼬리를 늘어놓은 닫힌 걸음은
   $$
   w = 1, 2, 3, 1, 4, 5, 1
   $$
   이다($w(0), \dots, w(6)$). $w(0) = w(3) = 1$이고 $0 \ne 3$이므로 $w$의 $\{0, \dots, 5\}$로의 제한은 단사가 아니고, [[cycle-in-a-graph|그래프의 사이클]]의 정의에 의해 $w$는 사이클이 아니다. $G$는 평면 회전계를 갖고 차수는 $4, 2, 2, 2, 2$로 모두 $2$ 이상이다. 따라서 이 두 조건 아래에서도 면을 따라 도는 닫힌 걸음은 사이클이 아닐 수 있다.
:::
