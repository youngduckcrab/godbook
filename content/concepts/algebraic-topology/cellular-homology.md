---
title: 세포 호몰로지
title_en: Cellular Homology
aliases: [세포 사슬 복합체, 세포 경계 사상, cellular chain complex, cellular homology]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10", "57Q05"]
level: grad
summary: 유한 CW 복합체의 이웃한 뼈대의 상대 호몰로지를 이어 세포마다 기저가 하나씩인 작은 사슬 복합체를 만들고, 그 호몰로지가 특이 호몰로지와 같다는 것을 증명한다. 뼈대를 지키는 사상에 대한 자연성, 계수를 바꿀 때의 행렬, 단체 사슬 복합체와의 일치를 함께 보인다.
requires: [module, finite-cw-complex, homology-of-skeleta, relative-singular-homology, chain-complex, chain-map-and-induced-map, exact-sequence-of-modules, independence-and-basis-of-modules, euclidean-domain, submodules-of-free-module-over-euclidean-domain, singular-homology-of-balls-and-spheres, singular-homology-of-sphere-maps, singular-and-simplicial-homology-agree, singular-homology, singular-simplex-and-chain-complex, boundary-map, chain-group, first-isomorphism-theorem-for-modules]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "16 Homology of CW-complexes, pp. 42–44 (Definition 16.1, p. 42; Theorem 16.3, Corollary 16.4, p. 44); 18 Euler characteristic, and homology approximation, p. 48"
    checked: original
    note: "(1)과 (2)는 43쪽의 그림을 따라가는 증명과 같은 줄거리이고, (3)은 Theorem 16.3 의 자연성, (4)의 (iii)은 Corollary 16.4 의 경우를 포함한다. 출처의 진술은 정수 계수이고 X 하나에 대한 것이다. 확인 질문 '세포의 수의 하한'과 같은 하한을 48쪽이 꼬임까지 넣어 적는다."
  - ref: chen-napkin
    loc: "Bonus: Cellular homology 장, Cellular chain complex 절, tex/homology/cellular.tex:134–210; Digression: why are the homology groups equal? 절, tex/homology/cellular.tex:212–360; A few harder problems to think about 절, tex/homology/cellular.tex:690–714"
    checked: original
    note: "출처는 (2)를 증명 없이 진술하고 연습문제로 돌리며, 그 풀이는 2차의 경우를 쓴다. 212–360 행은 두 호몰로지가 같은 까닭을 1차의 그림으로 설명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$, $k$는 정수이다. $X$는 [[finite-cw-complex|유한 CW 복합체]]이고 $A$는 그 부분 복합체이며, $k$-뼈대 $X_k$로 $Y_k = X_k \cup A$라 둔다. $H_p(X, A; R)$와 세 쌍의 연결 준동형은 [[relative-singular-homology|상대 특이 호몰로지]]의 것이고, 세포의 류 $[\mathsf{e}_j]$는 [[homology-of-skeleta|뼈대의 상대 호몰로지]]의 것이다. 사슬 복합체와 그 호몰로지는 [[chain-complex|R-가군의 사슬 복합체]]의 것이다.

**세포 사슬 복합체.** 정수 $k$마다
$$
C^{\mathrm{cell}}_k(X, A; R) = H_k(Y_k, Y_{k-1}; R)
$$
로 두고, $Y_{k-2} \subseteq Y_{k-1} \subseteq Y_k$의 연결 준동형
$$
\begin{aligned}
&d_k : H_k(Y_k, Y_{k-1}; R) \\
&\quad \to H_{k-1}(Y_{k-1}, Y_{k-2}; R), \\
&d_k[c] = [\partial c]
\end{aligned}
$$
을 둔다. $d_k$를 **세포 경계 사상**(cellular boundary map)이라 한다. $A = \emptyset$이면 $C^{\mathrm{cell}}_k(X; R)$로 쓴다.

다음이 성립한다.

1. (세포 사슬 복합체) $d_{k-1} \circ d_k$는 영 준동형이다. 따라서 이것들은 사슬 복합체이고, $C^{\mathrm{cell}}(X, A; R)$로 쓴다. $C^{\mathrm{cell}}_k(X, A; R)$는 $A$에 들지 않는 $k$-세포의 류 $[\mathsf{e}_j]$들을 [[independence-and-basis-of-modules|기저]]로 갖고, 그런 세포가 없으면 영가군이다.
2. (세포 호몰로지) $c \in C_k(Y_k; R)$이고 $\partial c \in C_{k-1}(A; R)$이면 $[c] \in C^{\mathrm{cell}}_k(X, A; R)$는 순환이고, 모든 순환은 이 꼴이다. 이 $[c]$의 호몰로지류를 $[c] \in H_k(X, A; R)$로 보내는 함수
   $$
   \begin{aligned}
   &\Theta_k : H_k\bigl(C^{\mathrm{cell}}(X, A; R)\bigr) \\
   &\quad \to H_k(X, A; R)
   \end{aligned}
   $$
   가 정확히 하나 있고, 그것은 동형사상이다.
3. (자연성) $X'$도 유한 CW 복합체이고 $A'$이 그 부분 복합체이며, 연속함수 $f : X \to X'$이 모든 $k$에서 $f(X_k) \subseteq X'_k$이고 $f(A) \subseteq A'$이라 하자. 그러면 $f_* : H_k(Y_k, Y_{k-1}; R) \to H_k(Y'_k, Y'_{k-1}; R)$들은 사슬 사상이고, 그 유도 사상과 $\Theta$에 대하여
   $$
   \Theta'_k \circ H_k(f_*) = f_* \circ \Theta_k
   $$
   이다.
4. (세포의 수로 아는 것) $A$에 들지 않는 $k$-세포의 개수를 $c_k$라 하자.
   - (i) $c_k = 0$이면 $H_k(X, A; R)$는 영가군이다.
   - (ii) $R$가 [[euclidean-domain|유클리드 정역]]이면 $H_k(X, A; R)$는 원소 $c_k$개로 생성되는 가군이다.
   - (iii) $c_{k-1} = c_{k+1} = 0$이면 $H_k(X, A; R) \cong R^{c_k}$이다. 특히 $A$에 들지 않는 세포의 차원이 모두 짝수이면 모든 $k$에서 그렇다.
5. (계수) $d_k[\mathsf{e}_j] = \sum_i a_{ij}[\mathsf{e}_i]$가 $R = \mathbb{Z}$에서의 식이면($i$는 $A$에 들지 않는 $(k - 1)$-세포의 번호, $a_{ij} \in \mathbb{Z}$), 모든 $R$에서 같은 식이 성립한다. 오른쪽은 $[\mathsf{e}_i]$의 정수배의 합이다.
6. (단체 복합체) $K$가 단체 복합체이고 $L$이 그 부분 복합체이며, $X_K$에 유한 CW 복합체의 (8)의 세포 구조를 주자. $\Lambda^K$가 [[singular-and-simplicial-homology-agree|단체 호몰로지와 특이 호몰로지의 일치]]의 비교 사상이면, $\sigma \in K^{(k)} - L^{(k)}$마다 $e_\sigma$를 $[\Lambda^K(e_\sigma)]$로 보내는 것은 사슬 복합체의 동형사상
   $$
   \begin{aligned}
   &C(K; R)/C(L; R) \\
   &\to C^{\mathrm{cell}}(X_K, X_K(L); R)
   \end{aligned}
   $$
   를 준다. 이 동형이 호몰로지에 유도하는 사상에 $\Theta_k$를 이은 것은 $\Lambda^K$가 유도하는 사상이다.
:::

:::english
Let $R$ be a commutative ring with identity, $p$, $k$ integers, $X$ a finite CW complex, $A$ a subcomplex, and $Y_k = X_k \cup A$.

**Cellular chain complex.** For each integer $k$ put $C^{\mathrm{cell}}_k(X, A; R) = H_k(Y_k, Y_{k-1}; R)$, and let $d_k : H_k(Y_k, Y_{k-1}; R) \to H_{k-1}(Y_{k-1}, Y_{k-2}; R)$, $d_k[c] = [\partial c]$, be the connecting homomorphism of the triple $Y_{k-2} \subseteq Y_{k-1} \subseteq Y_k$, the **cellular boundary map**. For $A = \emptyset$ we write $C^{\mathrm{cell}}_k(X; R)$.

The following hold.

1. (Cellular chain complex) $d_{k-1} \circ d_k$ is zero, so these form a chain complex $C^{\mathrm{cell}}(X, A; R)$. The module $C^{\mathrm{cell}}_k(X, A; R)$ has the classes $[\mathsf{e}_j]$ of the $k$-cells not in $A$ as a basis; it is zero if there are none.
2. (Cellular homology) If $c \in C_k(Y_k; R)$ and $\partial c \in C_{k-1}(A; R)$, then $[c] \in C^{\mathrm{cell}}_k(X, A; R)$ is a cycle, and every cycle is of this form. There is exactly one function $\Theta_k : H_k(C^{\mathrm{cell}}(X, A; R)) \to H_k(X, A; R)$ sending the homology class of this $[c]$ to $[c] \in H_k(X, A; R)$, and it is an isomorphism.
3. (Naturality) Let $X'$ be a finite CW complex with a subcomplex $A'$, and let $f : X \to X'$ be continuous with $f(X_k) \subseteq X'_k$ for all $k$ and $f(A) \subseteq A'$. Then the maps $f_* : H_k(Y_k, Y_{k-1}; R) \to H_k(Y'_k, Y'_{k-1}; R)$ form a chain map, and $\Theta'_k \circ H_k(f_*) = f_* \circ \Theta_k$.
4. (What the numbers of cells tell) Let $c_k$ be the number of $k$-cells not in $A$.
   - (i) If $c_k = 0$, then $H_k(X, A; R)$ is zero.
   - (ii) If $R$ is a Euclidean domain, $H_k(X, A; R)$ is generated by $c_k$ elements.
   - (iii) If $c_{k-1} = c_{k+1} = 0$, then $H_k(X, A; R) \cong R^{c_k}$. In particular this holds for all $k$ if all cells not in $A$ have even dimension.
5. (Coefficients) If $d_k[\mathsf{e}_j] = \sum_i a_{ij}[\mathsf{e}_i]$ for $R = \mathbb{Z}$, with $i$ running over the $(k-1)$-cells not in $A$ and $a_{ij} \in \mathbb{Z}$, then the same formula holds for every $R$.
6. (Simplicial complexes) Let $K$ be a simplicial complex with a subcomplex $L$, give $X_K$ the cell structure by its simplices, and let $\Lambda^K$ be the comparison map. Sending $e_\sigma$ to $[\Lambda^K(e_\sigma)]$ for $\sigma \in K^{(k)} - L^{(k)}$ gives an isomorphism of chain complexes $C(K; R)/C(L; R) \to C^{\mathrm{cell}}(X_K, X_K(L); R)$. The map it induces on homology followed by $\Theta_k$ is the map induced by $\Lambda^K$.
:::

## 직관

특이 사슬 복합체는 연속함수마다 기저가 하나씩이라 손으로 다룰 수 없을 만큼 큽니다. 세포 사슬 복합체는 세포마다 기저가 하나씩입니다. 점 하나와 $n$-세포 하나로 만든 구면이라면 $0$이 아닌 자리가 둘뿐입니다. (2)는 이렇게 줄여도 호몰로지를 잃지 않는다고 말합니다.

줄일 수 있는 까닭은 차수와 차원이 맞물리기 때문입니다. $k$차 호몰로지를 만드는 것은 $k$-세포이고, 그것을 메우는 것은 $(k + 1)$-세포입니다. $k$-세포들의 일차결합이 순환인지는 둘레를 $(k - 1)$-뼈대에서 보면 되고, 둘레 가운데 $(k - 2)$-뼈대로 밀려난 부분은 무시해도 됩니다. $d_k$가 바로 그 둘레입니다.

단체 복합체에서는 처음부터 이런 작은 복합체를 썼습니다. (6)은 그것이 세포 사슬 복합체의 특별한 경우라는 말입니다. 달라지는 것은 경계를 구하는 법입니다. 단체의 경계는 면의 교대합이라는 식으로 주어지지만, 세포의 경계는 붙임 사상에서 읽어 내야 합니다. 그 방법이 [[cellular-boundary-formula|세포 경계 공식]]입니다.

(3)의 가정에 주의해야 합니다. 세포 사슬 복합체에 사상을 주려면 뼈대를 뼈대로 보내야 합니다. 원을 조금 돌리는 함수조차 $0$-뼈대를 지키지 않을 수 있습니다.

## 증명

:::idea
$\operatorname{Ker} d_k$는 $H_k(Y_k, A)$와 같고, $\operatorname{Ran} d_{k+1}$은 $(k + 1)$-세포를 붙일 때 그 안에서 사라지는 부분과 같다.
:::

:::hint
$A \subseteq Y_{k-1} \subseteq Y_k$의 긴 완전열에서 $H_k(Y_{k-1}, A)$가 영가군이라는 것을 쓰십시오. 그러면 $H_k(Y_k, A)$는 $C^{\mathrm{cell}}_k$의 부분가군처럼 볼 수 있습니다.
:::

:::proof
계수 $R$를 적지 않고 $C_k = C^{\mathrm{cell}}_k(X, A)$로 줄여 쓴다. 괄호가 붙은 $C_k(Y)$는 특이 사슬군이다.

**(1).** 기저는 뼈대의 상대 호몰로지의 (2)이다. $c$가 $(Y_k, Y_{k-1})$의 상대 순환이면 $\partial c \in C_{k-1}(Y_{k-1})$이고 $d_{k-1}d_k[c] = [\partial\partial c] = 0$이다.

**(2).** $j_k : H_k(Y_k, A) \to H_k(Y_k, Y_{k-1}) = C_k$를 포함함수가 유도하는 준동형, $\delta'_k : C_k \to H_{k-1}(Y_{k-1}, A)$를 $A \subseteq Y_{k-1} \subseteq Y_k$의 연결 준동형이라 하자. 둘 다 $j_k[c] = [c]$, $\delta'_k[c] = [\partial c]$이므로
$$
d_k = j_{k-1} \circ \delta'_k
$$
이다. 뼈대의 상대 호몰로지의 (3)의 (i)에 의해 $H_k(Y_{k-1}, A)$는 영가군이므로, 완전열
$$
\begin{aligned}
H_k(Y_{k-1}, A) &\to H_k(Y_k, A) \\
&\xrightarrow{\ j_k\ } C_k \\
&\xrightarrow{\ \delta'_k\ } H_{k-1}(Y_{k-1}, A)
\end{aligned}
$$
에서 $j_k$는 단사이고 $\operatorname{Ran} j_k = \operatorname{Ker} \delta'_k$이다. $j_{k-1}$도 단사이므로 $\operatorname{Ker} d_k = \operatorname{Ker} \delta'_k = \operatorname{Ran} j_k$이다. $H_k(Y_k, A)$의 원소는 $\partial c \in C_{k-1}(A)$인 $c \in C_k(Y_k)$의 류이므로 순환에 대한 말이 증명되었다.

또 $\operatorname{Ran} d_{k+1} = j_k(\operatorname{Ran} \delta'_{k+1})$이므로, $j_k$는 동형사상
$$
\begin{aligned}
&H_k(Y_k, A)/\operatorname{Ran} \delta'_{k+1} \\
&\quad \to \operatorname{Ker} d_k/\operatorname{Ran} d_{k+1}
\end{aligned}
$$
을 준다. 한편 $A \subseteq Y_k \subseteq Y_{k+1}$의 완전열
$$
\begin{aligned}
C_{k+1} &\xrightarrow{\ \delta'_{k+1}\ } H_k(Y_k, A) \\
&\to H_k(Y_{k+1}, A) \\
&\to H_k(Y_{k+1}, Y_k)
\end{aligned}
$$
의 마지막 항은 영가군이므로(뼈대의 상대 호몰로지의 (2)) 가운데 화살표는 전사이고 핵이 $\operatorname{Ran} \delta'_{k+1}$이다. 뼈대의 상대 호몰로지의 (3)의 (ii)에 의해 $H_k(Y_{k+1}, A) \to H_k(X, A)$는 동형사상이므로, [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]에 의해 포함함수는 동형사상 $H_k(Y_k, A)/\operatorname{Ran} \delta'_{k+1} \to H_k(X, A)$를 준다. 두 동형을 이은 것이 $\Theta_k$이고, $\partial c \in C_{k-1}(A)$인 $c \in C_k(Y_k)$에서 $[c]$의 호몰로지류를 $[c]$로 보낸다. 모든 순환이 이 꼴이므로 그런 함수는 하나뿐이다.

**(3).** $f(Y_k) \subseteq Y'_k$이다. $f_*[c] = [f_\sharp(c)]$이고 $f_\sharp$은 $\partial$과 맞바뀌므로 $f_*$들은 $d_k$와 맞바뀐다. (2)의 꼴의 $c$에서 $\Theta'_k$와 $f_*$를 어느 순서로 쓰든 값은 $[f_\sharp(c)] \in H_k(X', A')$이다.

**(4).** (i) $C_k$가 영가군이므로 그 호몰로지도 영가군이다. (ii) $\operatorname{Ker} d_k$는 길이 $c_k$인 기저를 갖는 $C_k$의 부분가군이므로 원소 $c_k$개 이하로 생성되고([[submodules-of-free-module-over-euclidean-domain|유클리드 정역 위 자유 가군의 부분가군]]의 (1)) 그 몫도 그렇다. 모자라는 만큼 영원을 더해도 된다. (iii) $d_k$와 $d_{k+1}$이 영 준동형이므로 $H_k(C^{\mathrm{cell}}) \cong C_k \cong R^{c_k}$이다. 세포의 차원이 모두 짝수이면 $k$가 짝수일 때 이 경우이고, 홀수일 때 $c_k = 0$이므로 (i)이다.

**(5).** 뼈대의 상대 호몰로지의 (1)의 (ii)의 $u_{R}$는 연결 준동형과 맞바뀌고 $[\mathsf{e}_j]$를 $[\mathsf{e}_j]$로 보내므로, $\mathbb{Z}$에서의 식에 $u_R$를 씌우면 된다.

**(6).** $\sigma \in K^{(k)}$이고 $\hat\sigma = \Lambda^K(e_\sigma)$라 하자. 유한 CW 복합체의 (8)에서 $\hat\sigma = \Phi_\sigma \circ h_k$이므로 $C^{\mathrm{cell}}_k$에서
$$
[\hat\sigma] = (\Phi_\sigma)_*[h_k]
$$
이다. [[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]]의 (4)의 (i)에 의해 $[h_k]$는 $H_k(\mathbb{B}^k, \mathbb{S}^{k-1})$의 기저이고 $\omega_k$도 그러하므로, $R$의 가역원 $a$로 $[h_k] = a\omega_k$이다. $a$는 $k$에만 달려 있고 $[\hat\sigma] = a[\mathsf{e}_\sigma]$이므로, $\sigma \in K^{(k)} - L^{(k)}$인 $[\hat\sigma]$들은 $C^{\mathrm{cell}}_k(X_K, X_K(L))$의 기저이다. 왼쪽의 몫가군은 같은 $\sigma$들의 $e_\sigma$의 잉여류를 기저로 가지므로([[chain-group|사슬군]]의 (2), (5)), 이 대응은 각 차수에서 동형사상이다.

$\sigma \in L$이면 $\hat\sigma$는 $X_K(L)$의 단체이고 $[\hat\sigma] = 0$이므로, $C(K)$의 모든 원소 $c$는 $[\Lambda^K(c)]$로 간다. $\Lambda^K$는 사슬 사상이므로(단체 호몰로지와 특이 호몰로지의 일치의 (1)) $d_k[\Lambda^K(c)] = [\partial\Lambda^K(c)] = [\Lambda^K(\partial c)]$이고, 이것은 사슬 사상이다.

마지막 말을 보인다. $c \in C_k(K)$이고 $\partial c \in C_{k-1}(L)$이면 $\Lambda^K(c)$는 $X_K$의 $k$-뼈대의 사슬이고 경계가 $C_{k-1}(X_K(L))$에 든다. (2)에 의해 $\Theta_k$는 $[\Lambda^K(c)]$의 호몰로지류를 $[\Lambda^K(c)] \in H_k(X_K, X_K(L))$로 보낸다.
:::

## 예시와 반례

:::example[두 구면의 곱]
$m, n \ge 2$이고 $|m - n| \ge 2$이거나 $m = n$이라 합시다. 두 구면에 세포가 둘인 구조를 주면 $\mathbb{S}^m \times \mathbb{S}^n$의 세포의 차원은 $0$, $m$, $n$, $m + n$이고 이웃한 두 차원이 없습니다. (4)의 (iii)에 의해 $H_k(\mathbb{S}^m \times \mathbb{S}^n; R)$는 $m \ne n$이면 $k = 0, m, n, m + n$에서 $R$이고 나머지는 영가군입니다. $m = n$이면 $H_n \cong R^2$입니다. 경계 사상을 하나도 계산하지 않았습니다.
:::

:::example[구면의 두 세포 구조]
$n \ge 2$이면 세포가 둘인 구조에서 $C^{\mathrm{cell}}(\mathbb{S}^n; R)$는 $0$차와 $n$차의 $R$뿐이고 (4)의 (iii)으로 호몰로지가 나옵니다. 차원마다 세포가 둘인 구조에서는 $0$차부터 $n$차까지 모두 $R^2$이지만, (2)에 의해 호몰로지는 같습니다. 세포 사슬 복합체는 세포 구조에 달려 있고 호몰로지는 달려 있지 않습니다.
:::

:::counterexample[뼈대를 지키지 않는 사상]
$\mathbb{S}^1$에 $0$-세포 $e_2$와 $1$-세포 하나를 주고 $f(x) = -x$라 합시다. $f$는 $X_0 = \{e_2\}$를 $\{-e_2\}$로 보내므로 $X_0$으로 가는 사상을 주지 않고, $C^{\mathrm{cell}}_0$에 $f_*$를 정할 수 없습니다. 그래도 $f_* : H_k(\mathbb{S}^1; R) \to H_k(\mathbb{S}^1; R)$는 있습니다. 점 $e_2$, $-e_2$와 그 사이의 두 호를 세포로 하면 $f$가 뼈대를 지키고 (3)을 쓸 수 있습니다.
:::

## 확인 질문

:::check[0-세포가 하나일 때]
$X$의 $0$-세포가 하나이면 $d_1$은 무엇입니까?

---

영 준동형입니다. $C^{\mathrm{cell}}_0(X; R) = H_0(X_0; R)$이고 $X_0$은 한 점이므로 첨가 사상이 주는 $H_0(X_0; R) \to R$는 동형사상입니다. $d_1[c] = [\partial c]$이고 $\varepsilon(\partial c) = 0$이므로 $d_1[c] = 0$입니다.
:::

:::check[세포의 수의 하한]
$H_3(X; \mathbb{Z}) \cong \mathbb{Z}^2$인 유한 CW 복합체 $X$에는 $3$-세포가 적어도 몇 개 있어야 합니까?

---

둘입니다. (4)의 (ii)에 의해 $H_3(X; \mathbb{Z})$는 $c_3$개의 원소로 생성되는데, $\mathbb{Z}^2$은 원소 하나로 생성되지 않습니다.
:::
