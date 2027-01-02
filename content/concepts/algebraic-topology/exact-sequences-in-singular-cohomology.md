---
title: 코호몰로지의 완전열과 절제
title_en: Exact Sequences and Excision in Singular Cohomology
aliases: [코호몰로지의 긴 완전열, 코호몰로지의 절제 정리, 코호몰로지의 마이어–비토리스 완전열, 작은 코사슬, long exact sequence in cohomology, excision in cohomology, cohomology Mayer–Vietoris sequence, small cochains]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10"]
level: grad
summary: 쌍과 세 쌍의 긴 완전열, 절제 정리, 마이어–비토리스 완전열을 코호몰로지에서 증명한다. 작은 단체에서만 정해진 코사이클을 작은 사슬로 바꾸는 사슬 사상과 합성해 온전한 코사이클로 만드는 식을 쓰므로, 모든 공간과 모든 계수 가군에서 성립한다. 연결 준동형이 평가에서 호몰로지의 연결 준동형과 부호 없이 짝을 이룬다는 것도 보인다.
requires: [module, singular-cohomology, singular-simplex-and-chain-complex, small-singular-chains, relative-singular-homology, singular-mayer-vietoris-sequence, long-exact-homology-sequence, interior-and-closure, subspace-topology, short-exact-sequence-of-chain-complexes, chain-homotopy, five-lemma, direct-sum-of-modules, chain-map-and-induced-map, sum-and-intersection-of-submodules]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "26 Coproducts, cohomology, Definition 26.8, p. 76; 27 Ext and UCT, p. 80"
    checked: original
    note: "출처는 쌍의 긴 완전열을 상대 코사슬의 정의 바로 뒤에서 얻는다. 절제는 호몰로지의 절제와 보편 계수 정리에서 끌어내고, 마이어–비토리스 완전열은 진술만 적는다. 이 항목은 작은 사슬 정리의 사슬 사상 ρ 와 사슬 호모토피 D 를 코사슬에 합성한다. 연결 준동형을 적은 식의 부호는 코경계에 부호를 붙이지 않는 이 사이트의 약속을 따른다."
  - ref: chen-napkin
    loc: "Singular cohomology 장, Relative cohomology groups 절, tex/homology/cohomology.tex:737–772"
    checked: original
    note: "출처의 이 절은 상대 코호몰로지와 축약 코호몰로지의 정의를 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $N$은 $R$-가군, $p$는 정수이며 $X$, $Y$는 위상공간이다. 코사슬과 $d^p$, $H^p(X, A; N)$, 류 $[f]$, 유도 준동형 $f^*$, 제한 $a|_A$, 평가 $\langle a, \xi \rangle$, 쌍대 복합체는 [[singular-cohomology|특이 코호몰로지]]의 것이다. 특이 사슬과 부분공간의 사슬을 부분가군으로 보는 약속은 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것이고, $\mathcal{U}$에 작은 단체와 $C^{\mathcal{U}}_p(X; R)$, 사슬 사상 $\rho$와 준동형 $D$는 [[small-singular-chains|작은 특이 사슬 정리]]의 것이다. 쌍과 $H_p(X, A; R)$, 그 연결 준동형은 [[relative-singular-homology|상대 특이 호몰로지]]의 것이다. 내부 $\operatorname{Int}$와 폐포는 $X$에서의 것으로 [[interior-and-closure|내부와 폐포]]의 것이다. 코사슬의 복합체를 사슬 복합체로 보므로 [[long-exact-homology-sequence|긴 완전열과 연결 준동형]]을 쓸 수 있고, 연결 준동형은 위첨자로 센 차수를 하나 올린다.

**작은 코사슬.** $\mathcal{U}$가 $X$의 부분집합들의 집합족이고 그 원소들의 내부의 합집합이 $X$이며 $A \subseteq X$라 하자. $C^{\mathcal{U}}_p(X; R) \cap C_p(A; R)$에서 $0$인 $R$-준동형 $C^{\mathcal{U}}_p(X; R) \to N$을 $(X, A)$의 **$\mathcal{U}$에 작은 코사슬**이라 하고 그 전체를 $C_{\mathcal{U}}^p(X, A; N)$으로 쓴다. $\partial_{p+1}$과 합성하는 준동형을 코경계 사상 $d^p$로 두면 이것은 복합체를 이룬다. $C^{\mathcal{U}}_p(X; R)$로 제한하는 준동형을 $j^\sharp : C^p(X, A; N) \to C_{\mathcal{U}}^p(X, A; N)$으로 쓴다.

**집합족에서 사라지는 코사슬.** $\mathcal{A}$가 $X$의 부분집합들의 집합족이고 $S$가 그 원소들의 합집합이라 하자. 모든 $A \in \mathcal{A}$의 모든 $C_p(A; R)$에서 $0$인 $f \in C^p(X; N)$ 전체를 $C^p(X, \mathcal{A}; N)$으로 쓴다. 이것은 $C^*(X; N)$의 부분 사슬 복합체이고 $C^*(X, S; N) \subseteq C^*(X, \mathcal{A}; N)$이다. 그 코호몰로지를 $H^p(X, \mathcal{A}; N)$으로 쓴다. 부분공간 $S$에서 본 원소들의 내부의 합집합이 $S$이면 $\mathcal{A}$가 **제 합집합을 내부로 덮는다**고 하자. 원소가 모두 $X$의 열린집합이면 그렇고, 원소가 하나인 집합족과 $\{A, \emptyset\}$도 그렇다.

다음이 성립한다.

1. (쌍과 세 쌍의 긴 완전열) $A \subseteq B \subseteq X$라 하자. $B$의 단체에서 $f$와 같고 나머지 단체에서 $0$인 코사슬을 $\tilde{f}$로 쓰면, 모든 $f \in C^p(B, A; N)$에서 $\tilde{f} \in C^p(X, A; N)$이다. $f \in Z^p(B, A; N)$이고 $g \in C^p(X, A; N)$이 $B$의 단체에서 $f$와 같으면 $d^pg \in Z^{p+1}(X, B; N)$이고, $\delta^p[f] = [d^pg]$인 준동형
   $$
   \begin{aligned}
   &\delta^p : H^p(B, A; N) \\
   &\quad \to H^{p+1}(X, B; N)
   \end{aligned}
   $$
   이 정확히 하나 있다. 열
   $$
   \begin{gathered}
   \cdots \to H^p(X, B; N) \\
   \to H^p(X, A; N) \\
   \to H^p(B, A; N) \\
   \xrightarrow{\ \delta^p\ } H^{p+1}(X, B; N) \to \cdots
   \end{gathered}
   $$
   은 모든 자리에서 완전하다. 이름이 없는 준동형은 포함함수가 유도하는 것이다. $A = \emptyset$이면 쌍 $(X, B)$의 긴 완전열
   $$
   \begin{gathered}
   \cdots \to H^p(X, B; N) \\
   \to H^p(X; N) \\
   \to H^p(B; N) \\
   \xrightarrow{\ \delta^p\ } H^{p+1}(X, B; N) \to \cdots
   \end{gathered}
   $$
   이다. $A' \subseteq B' \subseteq X'$이고 연속함수 $f : X \to X'$이 $f(A) \subseteq A'$, $f(B) \subseteq B'$을 만족하면 $f$가 유도하는 준동형은 두 열의 $\delta^p$와 맞바뀐다.
2. (작은 코사슬) 위의 $\mathcal{U}$와 $A$에서 $j^\sharp$은 모든 차수의 코호몰로지에 동형사상을 유도하고, 그 역은 코사이클 $\psi$의 류를 $[\psi \circ \rho]$로 보낸다. $\psi \circ \rho$는 작은 단체에서 $\psi$와 같다.
3. (집합족에서 사라지는 코사슬) $\mathcal{A}$가 제 합집합 $S$를 내부로 덮으면, 포함 $C^*(X, S; N) \to C^*(X, \mathcal{A}; N)$은 모든 $p$에서 동형사상 $H^p(X, S; N) \to H^p(X, \mathcal{A}; N)$을 유도한다.
4. (절제) 아래의 준동형은 쌍의 포함함수가 유도하는 것이고, 모든 $p$에서 동형사상이다.
   - (i) $Z \subseteq A \subseteq X$이고 $\overline{Z} \subseteq \operatorname{Int} A$일 때
     $$
     \begin{aligned}
     &H^p(X, A; N) \\
     &\to H^p(X - Z, A - Z; N)
     \end{aligned}
     $$
   - (ii) $A, B \subseteq X$이고 $\operatorname{Int} A \cup \operatorname{Int} B = X$일 때
     $$
     \begin{aligned}
     &H^p(X, A; N) \\
     &\quad \to H^p(B, A \cap B; N)
     \end{aligned}
     $$
   - (iii) $K$가 닫힌집합이고 $W$가 $K \subseteq W$인 열린집합일 때
     $$
     \begin{aligned}
     &H^p(X, X - K; N) \\
     &\quad \to H^p(W, W - K; N)
     \end{aligned}
     $$
5. (마이어–비토리스 완전열) $A, B \subseteq X$이고 $\operatorname{Int} A \cup \operatorname{Int} B = X$라 하자. $f \in Z^p(A \cap B; N)$이면, $A \cap B$의 단체에서 $f$와 같은 $g \in C^p(A; N)$마다
   $$
   \psi(c + c') = (d^pg)(c)
   $$
   인 준동형 $\psi : C_{p+1}(A; R) + C_{p+1}(B; R) \to N$이 정확히 하나 있고($c \in C_{p+1}(A; R)$, $c' \in C_{p+1}(B; R)$), $\psi$는 $\{A, B\}$에 작은 코사이클이다. 그 류에 (2)로 대응하는 $H^{p+1}(X; N)$의 원소를 $\delta^p[f]$로 정한 것은 잘 정해진 준동형이고
   $$
   \begin{gathered}
   \cdots \to H^p(X; N) \\
   \to H^p(A; N) \oplus H^p(B; N) \\
   \to H^p(A \cap B; N) \\
   \xrightarrow{\ \delta^p\ } H^{p+1}(X; N) \to \cdots
   \end{gathered}
   $$
   은 모든 자리에서 완전하다. 이름이 없는 두 준동형은 $a$를 $(a|_A, a|_B)$로, $(a, b)$를 $a|_{A \cap B} - b|_{A \cap B}$로 보낸다.
6. (상대 꼴) $U$, $V$가 $X$의 열린집합이라 하자. 모든 $f \in Z^p(X, U \cap V; N)$은 $g \in C^p(X, U; N)$과 $k \in C^p(X, V; N)$으로 $f = g - k$의 꼴이고, 그런 $g$, $k$마다 $d^pg = d^pk$는 $C^{p+1}(X, \{U, V\}; N)$의 코사이클이다. 그 류에 (3)으로 대응하는 $H^{p+1}(X, U \cup V; N)$의 원소를 $\delta^p[f]$로 정한 것은 잘 정해진 준동형이고
   $$
   \begin{gathered}
   \cdots \to H^p(X, U \cup V; N) \\
   \to H^p(X, U; N) \oplus H^p(X, V; N) \\
   \to H^p(X, U \cap V; N) \\
   \xrightarrow{\ \delta^p\ } H^{p+1}(X, U \cup V; N) \to \cdots
   \end{gathered}
   $$
   은 모든 자리에서 완전하다. 이름이 없는 두 준동형은 $a$를 그 두 상의 순서쌍으로, $(a, b)$를 두 상의 차로 보낸다.
7. (마이어–비토리스 완전열의 자연성) $f : X \to Y$가 연속이고 $f(A) \subseteq A'$, $f(B) \subseteq B'$이며 $X$의 $A$, $B$와 $Y$의 $A'$, $B'$이 모두 (5)의 가정을 만족하면, $f$가 유도하는 준동형은 두 열의 모든 준동형과 맞바뀐다. $f(U) \subseteq U'$, $f(V) \subseteq V'$인 열린집합 $U'$, $V'$에 대한 (6)에서도 그렇다.
8. (평가와 연결 준동형) 부호 없이 다음이 성립한다.
   - (i) $A \subseteq B \subseteq X$이고 $a \in H^p(B, A; N)$, $\xi \in H_{p+1}(X, B; R)$이면 $\langle \delta^pa, \xi \rangle = \langle a, \delta_{p+1}\xi \rangle$이다. 오른쪽의 $\delta_{p+1}$은 세 쌍의 것이다.
   - (ii) (5)에서 $a \in H^p(A \cap B; N)$, $\xi \in H_{p+1}(X; R)$이면 $\langle \delta^pa, \xi \rangle = \langle a, \delta_{p+1}\xi \rangle$이다. 오른쪽의 $\delta_{p+1}$은 [[singular-mayer-vietoris-sequence|특이 호몰로지의 마이어–비토리스 완전열]]의 (1)의 것이다.
:::

:::english
Let $R$ be a commutative ring with identity, $N$ an $R$-module, $p$ an integer and $X$, $Y$ topological spaces.

**Small cochains.** Let $\mathcal{U}$ be a family of subsets of $X$ whose interiors cover $X$, and $A \subseteq X$. A homomorphism $C^{\mathcal{U}}_p(X; R) \to N$ vanishing on $C^{\mathcal{U}}_p(X; R) \cap C_p(A; R)$ is a **$\mathcal{U}$-small cochain** of $(X, A)$; these form a complex $C_{\mathcal{U}}^*(X, A; N)$. Let $j^\sharp$ be the restriction $C^p(X, A; N) \to C_{\mathcal{U}}^p(X, A; N)$.

**Cochains vanishing on a family.** For a family $\mathcal{A}$ of subsets of $X$ with union $S$, let $C^p(X, \mathcal{A}; N)$ be the module of $f \in C^p(X; N)$ vanishing on $C_p(A; R)$ for every $A \in \mathcal{A}$, and $H^p(X, \mathcal{A}; N)$ the cohomology of this complex, which contains $C^*(X, S; N)$. The family **covers its union by interiors** if the interiors of its members relative to $S$ have union $S$. This holds if all members are open in $X$, for a family with one member, and for $\{A, \emptyset\}$.

The following hold.

1. (Long exact sequences of pairs and triples) Let $A \subseteq B \subseteq X$. Extending $f \in C^p(B, A; N)$ by $0$ on the other simplices gives an element of $C^p(X, A; N)$. There is a unique homomorphism $\delta^p : H^p(B, A; N) \to H^{p+1}(X, B; N)$ with $\delta^p[f] = [d^pg]$ for every $g \in C^p(X, A; N)$ agreeing with the cocycle $f$ on simplices in $B$. The sequence $\cdots \to H^p(X, B; N) \to H^p(X, A; N) \to H^p(B, A; N) \to H^{p+1}(X, B; N) \to \cdots$ is exact everywhere. For $A = \emptyset$ it is the sequence of the pair $(X, B)$. It is natural for maps of triples.
2. (Small cochains) $j^\sharp$ induces isomorphisms on cohomology in all degrees, with inverse sending the class of a cocycle $\psi$ to $[\psi \circ \rho]$, and $\psi \circ \rho$ agrees with $\psi$ on small simplices.
3. (Cochains vanishing on a family) If $\mathcal{A}$ covers its union $S$ by interiors, the inclusion induces isomorphisms $H^p(X, S; N) \to H^p(X, \mathcal{A}; N)$ for all $p$.
4. (Excision) The following maps induced by inclusions are isomorphisms for all $p$.
   - (i) $H^p(X, A; N) \to H^p(X - Z, A - Z; N)$ if $Z \subseteq A$ and $\overline{Z} \subseteq \operatorname{Int} A$.
   - (ii) $H^p(X, A; N) \to H^p(B, A \cap B; N)$ if $\operatorname{Int} A \cup \operatorname{Int} B = X$.
   - (iii) $H^p(X, X - K; N) \to H^p(W, W - K; N)$ if $K$ is closed, $W$ is open and $K \subseteq W$.
5. (Mayer–Vietoris sequence) Let $\operatorname{Int} A \cup \operatorname{Int} B = X$. For $f \in Z^p(A \cap B; N)$ and $g \in C^p(A; N)$ agreeing with $f$ on simplices in $A \cap B$, $\psi(c + c') = (d^pg)(c)$ for $c \in C_{p+1}(A; R)$, $c' \in C_{p+1}(B; R)$ defines a cocycle $\psi$. Let $\delta^p[f] \in H^{p+1}(X; N)$ be the class corresponding to $[\psi]$ by (2). This is a well defined homomorphism, and $\cdots \to H^p(X; N) \to H^p(A; N) \oplus H^p(B; N) \to H^p(A \cap B; N) \to H^{p+1}(X; N) \to \cdots$ is exact everywhere, the unnamed maps sending $a$ to $(a|_A, a|_B)$ and $(a, b)$ to $a|_{A \cap B} - b|_{A \cap B}$.
6. (Relative form) For open sets $U$, $V$ of $X$, every $f \in Z^p(X, U \cap V; N)$ is $g - k$ with $g \in C^p(X, U; N)$, $k \in C^p(X, V; N)$, and then $d^pg = d^pk$ is a cocycle of $C^*(X, \{U, V\}; N)$. Let $\delta^p[f] \in H^{p+1}(X, U \cup V; N)$ correspond to its class by (3). This is a well defined homomorphism, and $\cdots \to H^p(X, U \cup V; N) \to H^p(X, U; N) \oplus H^p(X, V; N) \to H^p(X, U \cap V; N) \to H^{p+1}(X, U \cup V; N) \to \cdots$ is exact everywhere, the unnamed maps being the pair of images and the difference of images.
7. (Naturality of Mayer–Vietoris sequences) A continuous $f : X \to Y$ with $f(A) \subseteq A'$, $f(B) \subseteq B'$ induces homomorphisms commuting with all maps in the sequences (5) of $X$ and $Y$; likewise for (6) when $f(U) \subseteq U'$, $f(V) \subseteq V'$.
8. (Evaluation and connecting homomorphisms) Without signs:
   - (i) $\langle \delta^pa, \xi \rangle = \langle a, \delta_{p+1}\xi \rangle$ for $a \in H^p(B, A; N)$ and $\xi \in H_{p+1}(X, B; R)$.
   - (ii) $\langle \delta^pa, \xi \rangle = \langle a, \delta_{p+1}\xi \rangle$ for $a \in H^p(A \cap B; N)$ and $\xi \in H_{p+1}(X; R)$ in the situation of (5).
:::

## 직관

호몰로지에서 공간을 자르고 붙이던 도구가 코호몰로지에서도 모두 쓰입니다. 화살표의 방향만 뒤집힙니다. 호몰로지의 $\delta$가 상대 순환의 둘레를 떼어 내며 차수를 내렸다면, 코호몰로지의 $\delta$는 부분공간에서만 정해진 자를 전체로 넓혀 보고 넓힌 자가 어긋나는 만큼을 적으며 차수를 올립니다. $A$의 코사이클 $f$를 $X$의 코사이클로 넓힐 수 있으면 $\delta[f] = 0$이고, 거꾸로도 그렇습니다. 이것이 $H^p(A; N)$에서의 완전성입니다.

절제를 얻는 쉬운 길은 호몰로지의 절제에 보편 계수 정리를 쓰는 것이지만, 여기서는 사슬의 식을 그대로 씁니다. 작은 사슬로 바꾸는 사슬 사상 $\rho$가 식으로 주어져 있으므로, 작은 단체에서만 정해진 코사이클 $\psi$를 $\psi \circ \rho$로 넓히면 됩니다. 넓힌 것이 작은 단체에서는 처음 값 그대로라는 점이 계산할 때 편합니다.

마이어–비토리스의 $\delta$도 같은 생각입니다. 겹친 곳의 코사이클 $f$를 $A$ 쪽으로만 넓히고 $B$ 쪽은 $0$으로 둡니다. 둘은 겹친 곳에서 $f$만큼 다르지만, $f$가 코사이클이므로 코경계를 취하면 그 차이가 없어져 작은 단체 전체에서 하나의 코사이클이 됩니다.

부호는 평가에서 확인할 수 있습니다. $(d^pg)(c) = g(\partial c)$에 부호가 없으므로 $\delta$끼리의 짝도 부호 없이 맞습니다.

## 증명

:::idea
모든 것이 코사슬의 짧은 완전열에서 나온다. 전사인 것은 나머지 단체에서 $0$으로 넓히면 되고, 절제와 마이어–비토리스에는 $\rho$와 $D$를 코사슬에 합성해 얻는 (2)를 더한다.
:::

:::hint
$\rho \circ j = i$와 $j \circ \rho - i = \partial \circ D + D \circ \partial$의 왼쪽에 코사이클을 합성하면 무엇이 됩니까?
:::

:::hint
(5)에서는 작은 코사슬의 복합체에서 $C^*(A; N)$과 $C^*(B; N)$의 직합으로, 거기서 $C^*(A \cap B; N)$으로 가는 짧은 완전열을 만들어 보십시오.
:::

:::proof
**(1).** $B$의 단체에 대한 값으로 제한하는 준동형 $C^p(X, A; N) \to C^p(B, A; N)$을 생각하자. 핵은 $C^p(X, B; N)$이다. $\tilde{f}$는 $A$의 단체에서 $f$와 같으므로 $0$이고, 제한하면 $f$이다. 그러므로
$$
\begin{gathered}
0 \to C^*(X, B; N) \to C^*(X, A; N) \\
\to C^*(B, A; N) \to 0
\end{gathered}
$$
은 사슬 복합체의 짧은 완전열이다. $f$가 코사이클이고 $g$가 $f$를 넓힌 것이면 $(g, d^pg)$는 $f$의 연결 쌍이다. 긴 완전열과 연결 준동형의 (1)의 (iii)과 (2)–(4)가 진술을 주고, 자연성은 그 (5)이다.

**(2).** 작은 특이 사슬 정리의 (2)와 (4)에 의해 $\rho : C(X; R) \to C^{\mathcal{U}}(X; R)$는 사슬 사상이고, $\rho$와 $D$는 $C(A; R)$의 사슬을 $C(A; R)$로 보낸다. 그러므로 $\psi \in C_{\mathcal{U}}^p(X, A; N)$이면 $\psi \circ \rho \in C^p(X, A; N)$이고, $\psi$를 $\psi \circ \rho$로 보내는 $\rho^\sharp$은 코경계 사상과 맞바뀐다. $\rho \circ j = i$이므로 $j^\sharp(\psi \circ \rho) = \psi$이다. $f \in Z^p(X, A; N)$이면 $j \circ \rho - i = \partial \circ D + D \circ \partial$에서
$$
\begin{aligned}
&\rho^\sharp(j^\sharp f) - f \\
&= f \circ \partial \circ D + f \circ D \circ \partial \\
&= d^{p-1}(f \circ D)
\end{aligned}
$$
이고 $f \circ D \in C^{p-1}(X, A; N)$이다. 그러므로 두 사상이 유도하는 준동형은 서로의 역이다.

**(3).** 부분공간 $S$와 집합족 $\mathcal{A}$에 (2)를 쓴다. 코사슬을 $S$의 단체로 제한하는 것과 $\mathcal{A}$에 작은 단체로 제한하는 것을 세로로 견주면
$$
\begin{gathered}
0 \to C^*(X, S; N) \to C^*(X; N) \\
\to C^*(S; N) \to 0, \\
0 \to C^*(X, \mathcal{A}; N) \to C^*(X; N) \\
\to C_{\mathcal{A}}^*(S; N) \to 0
\end{gathered}
$$
이다. 첫째는 (1)의 것이다. 둘째도 짧은 완전열이다. $\mathcal{A}$에 작은 단체들이 $C^{\mathcal{A}}_p(S; R)$의 부분가군을 생성하고 그것들은 $C_p(X; R)$의 기저의 일부이므로, 작은 코사슬은 그 단체들에서의 값을 마음대로 정한 것이고 나머지 단체에서 $0$으로 넓힐 수 있다. 제한의 핵은 작은 단체에서 $0$인 코사슬 전체, 곧 $C^*(X, \mathcal{A}; N)$이다. 첫째에서 둘째로 가는 세로 사상은 포함, 항등함수, $j^\sharp$이고 네모꼴이 맞바뀐다. 항등함수와 $j^\sharp$은 모든 차수의 코호몰로지에서 동형사상이므로 두 긴 완전열과 [[five-lemma|다섯 보조정리]]의 (3)에 의해 포함도 그렇다.

**(4).** (ii) $\mathcal{U} = \{A, B\}$로 두면 $C^{\mathcal{U}}_p(X; R) = C_p(A; R) + C_p(B; R)$이다. $C_{\mathcal{U}}^p(X, A; N)$의 원소는 $A$나 $B$에 드는 단체마다 값을 정하되 $A$에 드는 단체에서는 $0$으로 정한 것이다. 이것은 $B$에 들고 $A$에 들지 않는 단체에서의 값으로 정해지므로, $B$의 단체로 제한하는
$$
C_{\mathcal{U}}^*(X, A; N) \to C^*(B, A \cap B; N)
$$
은 사슬 동형사상이다. 여기에 (2)의 $j^\sharp$을 이으면 포함함수가 주는 준동형이다.

(i) $B = X - Z$로 둔다. $\operatorname{Int} B = X - \overline{Z}$이므로 $\operatorname{Int} A \cup \operatorname{Int} B = X$이고 $A \cap B = A - Z$이다.

(iii) $A = X - K$, $B = W$로 둔다. 둘은 열린집합이고 합집합이 $X$이며 $A \cap B = W - K$이다.

**(5).** $\mathcal{U} = \{A, B\}$라 하자. 작은 코사슬 $\psi$를 $A$의 단체와 $B$의 단체로 제한한 것의 순서쌍으로 보내는 준동형과, $(g, k)$를 $A \cap B$의 단체로 제한한 것의 차로 보내는 준동형은
$$
\begin{gathered}
0 \to C_{\mathcal{U}}^*(X; N) \\
\to C^*(A; N) \oplus C^*(B; N) \\
\to C^*(A \cap B; N) \to 0
\end{gathered}
$$
을 이루고, 둘 다 코경계 사상과 맞바뀐다. 첫째는 단사이다. 겹친 단체에서 값이 같은 $g$와 $k$는 $A$나 $B$에 드는 단체마다 값을 하나 정하므로 작은 코사슬 하나에서 온다. $f \in C^p(A \cap B; N)$을 $A$의 나머지 단체에서 $0$으로 넓힌 것을 $g$라 하면 $(g, 0)$의 상이 $f$이다. 그러므로 이것은 짧은 완전열이다.

$f$가 코사이클이고 $g \in C^p(A; N)$이 $f$를 넓힌 것이면 $(d^pg, 0)$은 겹친 단체에서 $d^pf = 0$이므로 작은 코사슬 $\psi$ 하나에서 오고, 진술의 $c$, $c'$에서 $\psi(c + c') = (d^pg)(c)$이다. $\bigl((g, 0), \psi\bigr)$는 $f$의 연결 쌍이므로 연결 준동형은 $[f]$를 $[\psi]$로 보낸다. 그 긴 완전열에서 $H^p(C_{\mathcal{U}}^*(X; N))$을 (2)로 $H^p(X; N)$과 바꾸고, 직합의 코호몰로지를 코호몰로지의 직합으로 본다([[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (7)).

**(6).** 포함 $C^*(X, \{U, V\}; N) \to C^*(X, U; N)$과 $C^*(X, \{U, V\}; N) \to C^*(X, V; N)$이 주는 $e$의 상 $(e, e)$와, $(g, k)$의 상 $g - k$를 생각하자.
$$
\begin{gathered}
0 \to C^*(X, \{U, V\}; N) \\
\to C^*(X, U; N) \oplus C^*(X, V; N) \\
\to C^*(X, U \cap V; N) \to 0
\end{gathered}
$$
은 짧은 완전열이다. $g = k$이면 이 코사슬은 $U$의 단체에서도 $V$의 단체에서도 $0$이므로 가운데에서 완전하다. $f \in C^p(X, U \cap V; N)$에 대하여 $k$를 $U$의 단체에서 $-f$, 나머지 단체에서 $0$인 코사슬이라 하고 $g = f + k$라 하자. $V$의 단체는 $U$에도 들면 $U \cap V$의 단체이므로 $k$는 $V$의 단체에서 $0$이고, $g$는 $U$의 단체에서 $0$이며, $f = g - k$이다. $f$가 코사이클이면 $\bigl((g, k), d^pg\bigr)$가 연결 쌍이다. 나머지는 (5)에서와 같고, (2) 대신 (3)을 쓴다.

**(7).** $f_\sharp$은 $A$, $B$의 사슬을 $A'$, $B'$의 사슬로 보내므로 (5)의 짧은 완전열 사이의 사슬 사상을 주고, $j^\sharp$과 맞바뀐다. 긴 완전열과 연결 준동형의 (5)를 쓴다. (6)에서도 같다.

**(8).** (i) $a = [f]$이고 $g$가 (1)의 것이며 $\xi = [c]$라 하자. $\partial c \in C_p(B; R)$이므로 $(d^pg)(c) = g(\partial c) = f(\partial c)$이고, 세 쌍의 $\delta_{p+1}$은 $[c]$를 $[\partial c]$로 보낸다(상대 특이 호몰로지의 (4)).

(ii) $\xi = [a' + b']$, $a' \in C_{p+1}(A; R)$, $b' \in C_{p+1}(B; R)$로 쓰면 $\delta_{p+1}\xi = [\partial a']$이다. $\delta^p[f] = [\psi \circ \rho]$이고 $\rho(a' + b') = a' + b'$이므로 값은 $\psi(a' + b') = (d^pg)(a') = g(\partial a')$이다. $\partial a' \in C_p(A \cap B; R)$이므로 이것은 $f(\partial a')$이다.
:::

## 예시와 반례

:::example[원의 코호몰로지]
$X = \mathbb{T}$이고 $U = \mathbb{T} - \{1\}$, $V = \mathbb{T} - \{-1\}$이라 합시다. 둘은 축약가능하고, $U \cap V$는 축약가능한 두 조각이 서로소로 모인 열린집합입니다. [[singular-cohomology|특이 코호몰로지]]의 (5), (7)에 의해 (5)의 열에서 $0$이 아닌 부분은
$$
\begin{gathered}
0 \to H^0(X; N) \to N \oplus N \\
\to N \oplus N \\
\xrightarrow{\ \delta^0\ } H^1(X; N) \to 0
\end{gathered}
$$
입니다. 가운데 준동형은 $(s, t)$를 $(s - t, s - t)$로 보냅니다. 핵은 $s = t$인 것들이므로 $H^0(X; N) \cong N$이고, $(y, z)$를 $y - z$로 보내면 $H^1(X; N) \cong N$을 얻습니다. $p \ge 2$이면 $H^p(X; N)$의 양쪽이 영가군이므로 $H^p(X; N)$도 영가군입니다.
:::

:::example[구간의 두 끝점]
$X = [0, 1]$, $B = \{0, 1\}$에서 $f \in Z^0(B; N)$은 두 값 $f(0) = y$, $f(1) = z$입니다. 나머지 점에서 $0$으로 넓힌 $\tilde{f}$에 대하여 $\langle \delta^0[f], [\hat\gamma] \rangle = \tilde{f}(1) - \tilde{f}(0) = z - y$입니다. 여기서 $\gamma(s) = s$입니다. $y = z$이면 $f$는 상수함수로 넓혀지므로 $\delta^0[f] = 0$이고, $y \ne 0$일 때 위의 $\tilde{f}$는 코사이클이 아니지만 그래도 류는 $0$입니다.
:::

:::counterexample[내부로 덮지 않는 집합족]
$X = [0, 1]$에서 $\mathcal{A} = \{[0, \tfrac{1}{2}], (\tfrac{1}{2}, 1]\}$이라 합시다. 합집합은 $X$이지만 $\tfrac{1}{2}$은 어느 원소의 내부에도 들지 않습니다. $C^*(X, X; N)$은 영복합체입니다. 한편 점 $x$에서 첫째 조각이면 $0$, 둘째 조각이면 $y \in N$인 $0$-코사슬을 $u$라 하면, $d^0u$는 두 조각 안의 경로에서 $0$이므로 $C^1(X, \mathcal{A}; N)$의 코사이클입니다. $0$-코사슬이 $C^0(X, \mathcal{A}; N)$에 들면 모든 점에서 $0$이므로, $y \ne 0$이면 $d^0u \ne 0$은 이 복합체의 코경계가 아닙니다. 그러므로 $N$이 영가군이 아니면 (3)의 결론이 성립하지 않습니다.
:::

## 확인 질문

:::check[부분공간의 류를 넓히기]
$a \in H^p(A; N)$이 $X$의 류의 제한인 것은 언제입니까?

---

정확히 $\delta^pa = 0 \in H^{p+1}(X, A; N)$일 때입니다. (1)의 열이 $H^p(A; N)$에서 완전하다는 말입니다.
:::

:::check[한 조각이 전체일 때]
(5)에서 $A = X$이면 $\delta^p$는 무엇입니까?

---

영 준동형입니다. 이때 $A \cap B = B$이고, $(a, b)$를 $a|_B - b$로 보내는 준동형은 $(0, -b)$를 $b$로 보내므로 전사입니다. 완전성에 의해 $\delta^p$의 핵은 전체입니다.
:::
