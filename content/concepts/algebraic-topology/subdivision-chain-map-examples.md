---
title: 세분 사슬 사상의 계산
title_en: Computations with the Subdivision Chain Map
aliases: [세분 사슬 사상의 예, 변의 세분 사슬, 삼각형의 세분 사슬, examples of the subdivision chain map]
kind: proposition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 변 하나, 삼각형, 삼각형의 둘레, 음수 꼭짓점을 갖는 변에서 세분 사슬 사상과 마지막 꼭짓점 사상의 값을 모두 계산한다. 변에서는 두 사슬 사상을 거꾸로 합성한 것이 항등 사상과 다르다는 것과 둘을 잇는 사슬 호모토피의 값을 적고, 두 번 세분한 값도 계산한다. 둘레에서는 순환의 세분이 세분한 복합체의 1차 호몰로지를 생성한다.
requires: [function, module, free-module-on-a-finite-set, abstract-simplicial-complex, simplicial-complex-examples, chain-group, ordered-simplex-symbol, sign-of-a-permutation, boundary-map, cycles-and-boundaries, simplicial-homology, homology-of-small-complexes, chain-map-and-induced-map, chain-homotopy, simplicial-map, chain-map-of-a-simplicial-map, code-of-a-finite-set-of-integers, barycentric-subdivision, iterated-barycentric-subdivision, cone-carrier-lemma, subdivision-chain-map, last-vertex-map, subdivision-preserves-homology]
sources:
  - ref: ivanov-alexander-sperner
    loc: "2. A lemma of Alexander 절, Subdivision of chains 소제목, p. 9 (ivanov.txt:399–413)"
    checked: original
    note: "출처는 원소가 2개인 체를 계수로 하여, 단체 σ 의 세분 사슬을 σ 안에 있는 같은 차원의 작은 단체 전체의 합으로 정한다. 그래서 부호가 나타나지 않는다. 이 항목의 (1), (3), (4)의 값에서 부호를 지운 것이 그 합이다."
proof: full
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
꽉 찬 단체와 단체의 둘레는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $C_p(K; R)$와 $e_\sigma$는 [[chain-group|사슬군]]의 것, $Z_p(K; R)$와 $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$와 호몰로지류는 [[simplicial-homology|단체 호몰로지]]의 것이다. 방향 기호는 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 것이고, $f_\#$는 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 것이다. 번호 $c$는 [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]]의 것, $\operatorname{Sd} K$는 [[barycentric-subdivision|무게중심 세분]]의 것, $\operatorname{Sd}^2 K$는 [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 것이다. $\lambda^K$는 [[subdivision-chain-map|세분 사슬 사상]], $\ell_K$와 $\ell_K^2$은 [[last-vertex-map|마지막 꼭짓점 사상]], $\lambda^{K,2}$는 [[subdivision-preserves-homology|무게중심 세분은 호몰로지를 바꾸지 않는다]]는 정리의 거듭한 세분 사슬 사상이다. 번호의 값은
$$
\begin{gathered}
c(\{0\}) = 1, \quad c(\{1\}) = 4, \\
c(\{2\}) = 16, \quad c(\{0, 1\}) = 5, \\
c(\{0, 2\}) = 17, \quad c(\{1, 2\}) = 20, \\
c(\{0, 1, 2\}) = 21
\end{gathered}
$$
이다. $E$는 $\{0, 1\}$ 위의 꽉 찬 단체, $T$는 $\{0, 1, 2\}$ 위의 꽉 찬 단체, $P$는 $\{0, 1, 2\}$ 위의 단체의 둘레이다.

1. (변) $\lambda^E_1(e_{\{0,1\}}) = e_{\{1,5\}} - e_{\{4,5\}}$이다. $\ell_E(1) = 0$, $\ell_E(4) = \ell_E(5) = 1$이고
   $$
   \begin{aligned}
   ((\ell_E)_\#)_1(e_{\{1,5\}}) &= e_{\{0,1\}}, \\
   ((\ell_E)_\#)_1(e_{\{4,5\}}) &= 0
   \end{aligned}
   $$
   이다.
2. (변에서 거꾸로 합성한 것) $g = \lambda^E \circ (\ell_E)_\#$라 하자.
   - (i) $g_0(e_{\{1\}}) = e_{\{1\}}$, $g_0(e_{\{4\}}) = g_0(e_{\{5\}}) = e_{\{4\}}$이고
     $$
     \begin{aligned}
     g_1(e_{\{1,5\}}) &= e_{\{1,5\}} - e_{\{4,5\}}, \\
     g_1(e_{\{4,5\}}) &= 0
     \end{aligned}
     $$
     이다. 따라서 $g$는 $C(\operatorname{Sd} E; R)$의 항등 사슬 사상이 아니다.
   - (ii) 무게중심 세분은 호몰로지를 바꾸지 않는다는 정리의 (2)를 $K = E$에 썼을 때의 $h$는 $h_0(e_{\{5\}}) = -e_{\{4,5\}}$, $h_0(e_{\{1\}}) = h_0(e_{\{4\}}) = 0$이고, $p \ne 0$이면 $h_p$는 영 준동형이다.
3. (삼각형)
   $$
   \begin{aligned}
   &\lambda^T_2(e_{\{0,1,2\}}) \\
   &\quad = e_{\{1,5,21\}} - e_{\{1,17,21\}} \\
   &\qquad - e_{\{4,5,21\}} + e_{\{4,20,21\}} \\
   &\qquad + e_{\{16,17,21\}} - e_{\{16,20,21\}}
   \end{aligned}
   $$
   이다. $((\ell_T)_\#)_2$는 $e_{\{1,5,21\}}$을 $e_{\{0,1,2\}}$로, 나머지 다섯 $2$-단체의 $e_s$를 $0$으로 보낸다.
4. (삼각형의 둘레) $z = e_{\{0,1\}} - e_{\{0,2\}} + e_{\{1,2\}} \in Z_1(P; R)$라 하자. 그러면
   $$
   \begin{aligned}
   \lambda^P_1(z) ={} &e_{\{1,5\}} - e_{\{4,5\}} \\
   &+ e_{\{4,20\}} - e_{\{16,20\}} \\
   &+ e_{\{16,17\}} - e_{\{1,17\}}
   \end{aligned}
   $$
   이다. 이것은 $\operatorname{Sd} P$의 $1$-순환이고 $((\ell_P)_\#)_1(\lambda^P_1(z)) = z$이며, $r \in R$를 $r\lambda^P_1(z) + B_1(\operatorname{Sd} P; R)$로 보내는 함수 $R \to H_1(\operatorname{Sd} P; R)$는 동형사상이다.
5. (두 번 세분한 변) $\operatorname{Sd}^2 E$의 꼭짓점은 $4$, $256$, $1024$, $1028$, $1280$이고
   $$
   \begin{aligned}
   &\lambda^{E,2}_1(e_{\{0,1\}}) \\
   &\quad = e_{\{4,1028\}} - e_{\{1024,1028\}} \\
   &\qquad + e_{\{1024,1280\}} \\
   &\qquad - e_{\{256,1280\}}
   \end{aligned}
   $$
   이다. $\ell_E^2(4) = 0$이고 다른 네 꼭짓점에서 $\ell_E^2$의 값은 $1$이다.
6. (음수 꼭짓점) $K$가 $\{-1, 0\}$ 위의 꽉 찬 단체이면 $c(\{-1\}) = 2$, $c(\{0\}) = 1$, $c(\{-1, 0\}) = 3$이고
   $$
   \lambda^K_1(e_{\{-1,0\}}) = e_{\{2,3\}} - e_{\{1,3\}}
   $$
   이다. $\ell_K(2) = -1$, $\ell_K(1) = \ell_K(3) = 0$이다.
:::

:::english
Full simplices and the boundary of a simplex are as in the entry on examples of simplicial complexes. $R$ is a commutative ring with identity in the sense of the entry on modules; $C_p(K; R)$ and $e_\sigma$ are as in the entry on chain groups, $Z_p(K; R)$ and $B_p(K; R)$ are as in the entry on cycles and boundaries, and $H_p(K; R)$ and homology classes are as in the entry on simplicial homology. Orientation symbols are as in the entry on vertex sequences and orientation symbols, and $f_\#$ is as in the entry on the chain map induced by a simplicial map. The code $c$ is as in the entry on codes of finite sets of integers, $\operatorname{Sd} K$ is as in the entry on barycentric subdivision, and $\operatorname{Sd}^2 K$ is as in the entry on iterated barycentric subdivision. $\lambda^K$ is the subdivision chain map, $\ell_K$ and $\ell_K^2$ are the last vertex maps, and $\lambda^{K,2}$ is the iterated subdivision chain map of the theorem that subdivision preserves homology. The values of the code are
$$
\begin{gathered}
c(\{0\}) = 1, \quad c(\{1\}) = 4, \\
c(\{2\}) = 16, \quad c(\{0, 1\}) = 5, \\
c(\{0, 2\}) = 17, \quad c(\{1, 2\}) = 20, \\
c(\{0, 1, 2\}) = 21.
\end{gathered}
$$
$E$ is the full simplex on $\{0, 1\}$, $T$ is the full simplex on $\{0, 1, 2\}$, and $P$ is the boundary of the simplex on $\{0, 1, 2\}$.

1. (Edge) $\lambda^E_1(e_{\{0,1\}}) = e_{\{1,5\}} - e_{\{4,5\}}$. We have $\ell_E(1) = 0$, $\ell_E(4) = \ell_E(5) = 1$ and
   $$
   \begin{aligned}
   ((\ell_E)_\#)_1(e_{\{1,5\}}) &= e_{\{0,1\}}, \\
   ((\ell_E)_\#)_1(e_{\{4,5\}}) &= 0.
   \end{aligned}
   $$
2. (The composition in the other order on the edge) Let $g = \lambda^E \circ (\ell_E)_\#$.
   - (i) We have $g_0(e_{\{1\}}) = e_{\{1\}}$, $g_0(e_{\{4\}}) = g_0(e_{\{5\}}) = e_{\{4\}}$ and
     $$
     \begin{aligned}
     g_1(e_{\{1,5\}}) &= e_{\{1,5\}} - e_{\{4,5\}}, \\
     g_1(e_{\{4,5\}}) &= 0.
     \end{aligned}
     $$
     Hence $g$ is not the identity chain map of $C(\operatorname{Sd} E; R)$.
   - (ii) The $h$ of (2) of the theorem that subdivision preserves homology, applied to $K = E$, satisfies $h_0(e_{\{5\}}) = -e_{\{4,5\}}$ and $h_0(e_{\{1\}}) = h_0(e_{\{4\}}) = 0$, and $h_p$ is the zero homomorphism for $p \ne 0$.
3. (Triangle) We have
   $$
   \begin{aligned}
   &\lambda^T_2(e_{\{0,1,2\}}) \\
   &\quad = e_{\{1,5,21\}} - e_{\{1,17,21\}} \\
   &\qquad - e_{\{4,5,21\}} + e_{\{4,20,21\}} \\
   &\qquad + e_{\{16,17,21\}} - e_{\{16,20,21\}}.
   \end{aligned}
   $$
   The map $((\ell_T)_\#)_2$ sends $e_{\{1,5,21\}}$ to $e_{\{0,1,2\}}$ and sends $e_s$ to $0$ for the other five $2$-simplices $s$.
4. (Boundary of the triangle) Let $z = e_{\{0,1\}} - e_{\{0,2\}} + e_{\{1,2\}} \in Z_1(P; R)$. Then
   $$
   \begin{aligned}
   \lambda^P_1(z) ={} &e_{\{1,5\}} - e_{\{4,5\}} \\
   &+ e_{\{4,20\}} - e_{\{16,20\}} \\
   &+ e_{\{16,17\}} - e_{\{1,17\}}.
   \end{aligned}
   $$
   This is a $1$-cycle of $\operatorname{Sd} P$, we have $((\ell_P)_\#)_1(\lambda^P_1(z)) = z$, and the function $R \to H_1(\operatorname{Sd} P; R)$ sending $r \in R$ to $r\lambda^P_1(z) + B_1(\operatorname{Sd} P; R)$ is an isomorphism.
5. (The edge subdivided twice) The vertices of $\operatorname{Sd}^2 E$ are $4$, $256$, $1024$, $1028$, $1280$, and
   $$
   \begin{aligned}
   &\lambda^{E,2}_1(e_{\{0,1\}}) \\
   &\quad = e_{\{4,1028\}} - e_{\{1024,1028\}} \\
   &\qquad + e_{\{1024,1280\}} \\
   &\qquad - e_{\{256,1280\}}.
   \end{aligned}
   $$
   We have $\ell_E^2(4) = 0$, and the value of $\ell_E^2$ at the other four vertices is $1$.
6. (Negative vertices) If $K$ is the full simplex on $\{-1, 0\}$, then $c(\{-1\}) = 2$, $c(\{0\}) = 1$, $c(\{-1, 0\}) = 3$ and
   $$
   \lambda^K_1(e_{\{-1,0\}}) = e_{\{2,3\}} - e_{\{1,3\}}.
   $$
   We have $\ell_K(2) = -1$ and $\ell_K(1) = \ell_K(3) = 0$.
:::

## 직관

부호는 방향으로 읽으면 쉽습니다. (1)의 오른쪽은 $[1, 5] + [5, 4]$이고, 꼭짓점 $0$의 번호 $1$에서 가운데 점 $5$로, 다시 꼭짓점 $1$의 번호 $4$로 가는 길입니다. $e_{\{4,5\}}$에 붙은 $-1$은 "번호가 작은 쪽에서 큰 쪽으로"라는 정해진 방향이 길의 방향과 반대라는 뜻일 뿐입니다.

(4)의 여섯 항도 이어 붙이면
$$
\begin{aligned}
&[1, 5] + [5, 4] + [4, 20] \\
&\quad + [20, 16] + [16, 17] + [17, 1]
\end{aligned}
$$
이라는 한 바퀴입니다. 꼭짓점 $0$, $1$, $2$의 번호 $1$, $4$, $16$과 변의 가운데 점의 번호 $5$, $20$, $17$을 번갈아 지납니다.

(3)에서는 삼각형이 가운데 점 $21$을 공유하는 여섯 조각으로 나뉩니다. 안쪽 변은 두 조각이 함께 갖고, 부호는 그 변의 계수가 경계에서 지워지도록 정해져 있습니다. 바깥쪽에는 (4)의 여섯 변만 남습니다.

## 증명

:::idea
세분 사슬 사상의 (3)의 식에 꼭짓점 열을 모두 넣는다. (2)의 (ii)는 뿔 운반 보조정리의 식을 차례로 계산하고, (4)의 동형사상은 둘레의 $H_1$에 관한 앞의 결과를 동형사상 $H_1(\lambda^P)$로 옮긴다.
:::

:::hint
(3)에서 꼭짓점 열 $w$마다 $F_w$와 자리 치환의 부호를 표로 적는다. 두 값을 맞바꾼 열의 부호는 $-1$이고, 셋을 돌린 열의 부호는 $1$이다.
:::

:::proof
**번호.** [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]]의 정의에서 $\mu(0) = 0$, $\mu(-1) = 1$, $\mu(1) = 2$, $\mu(2) = 4$, $\mu(4) = 8$, $\mu(5) = 10$이고 $c(\sigma)$는 $v \in \sigma$에 대한 $2^{\mu(v)}$의 합이다. 이것으로 진술의 번호를 모두 얻는다.

**(1)** $\{0, 1\}$의 꼭짓점 열은 $(0, 1)$과 $(1, 0)$이다. $F_{(0,1)} = \{c(\{0\}), c(\{0,1\})\} = \{1, 5\}$이고 부호는 $1$이며, $F_{(1,0)} = \{c(\{1\}), c(\{0,1\})\} = \{4, 5\}$이고 부호는 $-1$이다. [[subdivision-chain-map|세분 사슬 사상]]의 (3)이 첫째 식을 준다. $\ell_E$의 값은 $\max\{0\} = 0$, $\max\{1\} = \max\{0, 1\} = 1$이다. $\{1, 5\}$의 크기순 꼭짓점 열 $(1, 5)$의 상은 $(0, 1)$이고, $\{4, 5\}$에서는 두 꼭짓점의 상이 같으므로 $\ell_E$가 [[simplicial-map|퇴화한다]].

**(2)** (i) 세분 사슬 사상의 조건 (b)에 의해 $\lambda^E_0(e_{\{0\}}) = e_{\{1\}}$, $\lambda^E_0(e_{\{1\}}) = e_{\{4\}}$이다. 이것과 (1)에서 값이 나온다. $R$에서 $1 \ne 0$이므로 $g_1(e_{\{4,5\}}) = 0 \ne e_{\{4,5\}}$이고, 따라서 $g$는 항등 사슬 사상이 아니다.

(ii) $s = \{1\}$과 $s = \{4\}$에서는 $g_0(e_s) - e_s = 0$이므로 $h_0(e_s) = 0$이다. $s = \{5\}$에서는 $\operatorname{top}(s) = \{0, 1\}$이고 $a(s) = 5$이며
$$
\begin{aligned}
h_0(e_{\{5\}}) &= \kappa^{\operatorname{Sd} E,\, 5}_0(e_{\{4\}} - e_{\{5\}}) \\
&= [5, 4] = -e_{\{4,5\}}
\end{aligned}
$$
이다([[cone-carrier-lemma|뿔 운반 보조정리]]의 (2)의 (i)). $p = 1$에서 뿔 운반 보조정리의 (3)의 (b)의 $y_s$는
$$
\begin{aligned}
y_{\{1,5\}} &= (e_{\{1,5\}} - e_{\{4,5\}}) - e_{\{1,5\}} \\
&\qquad - h_0(e_{\{5\}} - e_{\{1\}}) \\
&= -e_{\{4,5\}} + e_{\{4,5\}} = 0, \\
y_{\{4,5\}} &= 0 - e_{\{4,5\}} \\
&\qquad - h_0(e_{\{5\}} - e_{\{4\}}) \\
&= -e_{\{4,5\}} + e_{\{4,5\}} = 0
\end{aligned}
$$
이므로 $h_1$은 영 준동형이다. $\operatorname{Sd} E$의 단체는 원소를 많아야 둘 가지므로 $p \ge 2$이면 $C_p(\operatorname{Sd} E; R)$는 영가군이고 $h_p$는 영 준동형이다. $p < 0$이면 $h_p$는 정의에 의해 영 준동형이다.

**(3)** $\{0, 1, 2\}$의 여섯 꼭짓점 열과 그 $F_w$, 부호 $\varepsilon_w$는 다음과 같다.
$$
\begin{aligned}
(0, 1, 2) &: \quad \{1, 5, 21\}, \quad 1 \\
(0, 2, 1) &: \quad \{1, 17, 21\}, \quad -1 \\
(1, 0, 2) &: \quad \{4, 5, 21\}, \quad -1 \\
(1, 2, 0) &: \quad \{4, 20, 21\}, \quad 1 \\
(2, 0, 1) &: \quad \{16, 17, 21\}, \quad 1 \\
(2, 1, 0) &: \quad \{16, 20, 21\}, \quad -1
\end{aligned}
$$
크기순 꼭짓점 열이 $(0, 1, 2)$이므로 $\rho_w(i) = w_i$이다. 자리 치환은 첫째가 항등치환, 둘째, 셋째, 여섯째가 호환, 넷째와 다섯째가 길이 $3$인 순환치환이다([[sign-of-a-permutation|치환의 부호]]). $\ell_T$의 값은 $1$에서 $0$, $4$와 $5$에서 $1$, $16$, $17$, $20$, $21$에서 $2$이다. 따라서 $\{1, 5, 21\}$의 크기순 꼭짓점 열의 상은 $(0, 1, 2)$이다. 나머지 다섯 단체는 $\ell_T$의 값이 같은 두 꼭짓점을 갖는다. $\{1, 17, 21\}$과 $\{16, 17, 21\}$에서는 $17$과 $21$에서 값이 $2$로 같고, $\{4, 20, 21\}$과 $\{16, 20, 21\}$에서는 $20$과 $21$에서 값이 $2$로 같으며, $\{4, 5, 21\}$에서는 $4$와 $5$에서 값이 $1$로 같다. 그래서 $\ell_T$는 이 다섯에서 퇴화한다.

**(4)** (1)과 같은 계산으로
$$
\begin{aligned}
\lambda^P_1(e_{\{0,1\}}) &= e_{\{1,5\}} - e_{\{4,5\}}, \\
\lambda^P_1(e_{\{0,2\}}) &= e_{\{1,17\}} - e_{\{16,17\}}, \\
\lambda^P_1(e_{\{1,2\}}) &= e_{\{4,20\}} - e_{\{16,20\}}
\end{aligned}
$$
이고, 이것을 $z$에 넣으면 진술의 식이다. [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (5)에 의해 $z \in Z_1(P; R)$이고, $\lambda^P$는 사슬 사상이므로 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (1)에 의해 $\lambda^P_1(z)$는 $1$-순환이다. 둘째 주장은 [[subdivision-preserves-homology|무게중심 세분은 호몰로지를 바꾸지 않는다]]는 정리의 (1)이다. 작은 복합체의 호몰로지의 (5)에 의해 $r$을 $rz + B_1(P; R)$로 보내는 함수는 $R$에서 $H_1(P; R)$로의 동형사상이고, 그 정리의 (3)에 의해 $H_1(\lambda^P)$도 동형사상이다. 두 함수의 합성은 $r$을 $r\lambda^P_1(z) + B_1(\operatorname{Sd} P; R)$로 보낸다.

**(5)** $\operatorname{Sd} E$의 단체는 $\{1\}$, $\{4\}$, $\{5\}$, $\{1, 5\}$, $\{4, 5\}$이고, 그 번호는 차례로 $4$, $256$, $1024$, $4 + 1024 = 1028$, $256 + 1024 = 1280$이다. 변 $\{1, 5\}$와 $\{4, 5\}$의 두 꼭짓점 열에 세분 사슬 사상의 (3)을 쓰면
$$
\begin{aligned}
\lambda^{\operatorname{Sd} E}_1(e_{\{1,5\}}) &= e_{\{4,1028\}} \\
&\qquad - e_{\{1024,1028\}}, \\
\lambda^{\operatorname{Sd} E}_1(e_{\{4,5\}}) &= e_{\{256,1280\}} \\
&\qquad - e_{\{1024,1280\}}
\end{aligned}
$$
이다. $\lambda^{E,2} = \lambda^{\operatorname{Sd} E} \circ \lambda^E$이므로 (1)에 의해 첫째에서 둘째를 뺀 것이 진술의 식이다. $\ell_{\operatorname{Sd} E}$의 값은 $4$에서 $1$, $256$에서 $4$, $1024$, $1028$, $1280$에서 $5$이고, 여기에 (1)의 $\ell_E$를 쓴다.

**(6)** 크기순 꼭짓점 열은 $(-1, 0)$이다. $F_{(-1,0)} = \{c(\{-1\}), c(\{-1,0\})\} = \{2, 3\}$이고 부호는 $1$이며, $F_{(0,-1)} = \{1, 3\}$이고 부호는 $-1$이다. $\ell_K$의 값은 $\max\{-1\} = -1$, $\max\{0\} = \max\{-1, 0\} = 0$이다.
:::

## 예시와 반례

:::example[삼각형의 안쪽 변이 지워지는 것]
(3)의 사슬의 경계에서 안쪽 변 $\{5, 21\}$의 계수를 봅시다. $e_{\{1,5,21\}}$의 경계는 $e_{\{5,21\}} - e_{\{1,21\}} + e_{\{1,5\}}$이고 $e_{\{4,5,21\}}$의 경계는 $e_{\{5,21\}} - e_{\{4,21\}} + e_{\{4,5\}}$입니다. (3)에서 두 단체의 계수가 $1$과 $-1$이므로 $\{5, 21\}$의 계수는 $1 - 1 = 0$입니다. $\{1, 21\}$은 $\{1, 5, 21\}$과 $\{1, 17, 21\}$이 함께 갖고 계수는 $-1 + 1 = 0$입니다. 남은 바깥쪽 변의 계수를 모으면 (4)의 사슬이 됩니다.
:::

:::counterexample[둘레의 한 조각을 빼면]
(4)의 $\lambda^P_1(z)$에서 항 $e_{\{1,5\}}$를 빼면 경계가 $-(e_{\{5\}} - e_{\{1\}})$이 되어 순환이 아닙니다. 순환이 되려면 꼭짓점마다 들어오는 것과 나가는 것이 맞아야 하고, 꼭짓점 $1$과 $5$에서 그것이 깨집니다.
:::

:::example[꼭짓점의 순서와 번호의 순서가 거꾸로인 변]
(1)과 (6)은 모두 변 하나를 세분한 것입니다. (1)에서는 작은 꼭짓점 $0$의 번호가 $1$이고 큰 꼭짓점 $1$의 번호가 $4$입니다. (6)에서는 작은 꼭짓점 $-1$의 번호가 $2$이고 큰 꼭짓점 $0$의 번호가 $1$입니다. 그래도 두 식은 같은 꼴입니다. 작은 꼭짓점의 번호를 품는 변의 계수가 $1$이고 큰 꼭짓점의 번호를 품는 변의 계수가 $-1$입니다. 부호를 정하는 것은 번호가 아니라 $K$의 꼭짓점의 순서입니다.
:::

## 확인 질문

:::check[변의 호모토피가 식을 만족하는지]
(2)의 $g$와 $h$로 $g_1(e_{\{4,5\}}) - e_{\{4,5\}} = \partial_2(h_1(e_{\{4,5\}})) + h_0(\partial_1(e_{\{4,5\}}))$를 확인해 보십시오.

---

왼쪽은 $0 - e_{\{4,5\}} = -e_{\{4,5\}}$입니다. $h_1 = 0$이고 $\partial_1(e_{\{4,5\}}) = e_{\{5\}} - e_{\{4\}}$이므로 오른쪽은 $h_0(e_{\{5\}}) - h_0(e_{\{4\}}) = -e_{\{4,5\}}$입니다. 두 쪽이 같습니다.
:::

:::check[두 번 세분한 변의 사슬을 되돌리기]
(5)의 네 항 가운데 $((\ell_E^2)_\#)_1$에 의한 값이 $0$이 아닌 것은 무엇입니까?

---

$e_{\{4,1028\}}$ 하나입니다. $\ell_E^2$의 값은 $4$에서만 $0$이고 다른 꼭짓점에서 모두 $1$이므로, 꼭짓점 $4$를 품지 않는 세 변에서는 퇴화합니다. $\{4, 1028\}$에서는 $(4, 1028)$의 상이 $(0, 1)$이므로 값은 $e_{\{0,1\}}$입니다.
:::
