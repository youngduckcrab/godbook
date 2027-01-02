---
title: 코호몰로지의 보편 계수 정리
title_en: Universal Coefficient Theorem for Cohomology
aliases: [세포 코호몰로지, 세포 코사슬 복합체, 평가 준동형의 핵과 전사, 코호몰로지의 꼬임, universal coefficient theorem for cohomology, cellular cohomology, cellular cochain complex]
kind: theorem
field: algebraic-topology
msc: ["55U20", "55N10"]
level: grad
summary: "코호몰로지류를 호몰로지류에서 평가하는 준동형이 잃는 것은 한 차수 아래 호몰로지의 꼬임에서 나오는 부분뿐임을 증명한다. 사슬 가군에 유한한 기저가 있는 사슬 복합체에서 짧은 완전열과 그 갈라짐을 얻고, 세포 사슬의 쌍대로 유한 CW 복합체의 코호몰로지를 계산한다. 이것으로 유한 CW 복합체와 그 수축에서 평가 준동형이 전사이고, 체 계수에서는 동형임을 보인다."
requires: [module, module-homomorphism, euclidean-domain, field, dimension-over-a-field, integers-modulo-n, generated-submodule, direct-sum-of-modules, independence-and-basis-of-modules, free-module, submodules-of-free-module-over-euclidean-domain, torsion-submodule, torsion-free-finitely-generated-module-is-free, fundamental-theorem-of-finitely-generated-abelian-groups, finitely-generated-projective-module, exact-sequence-of-modules, split-exact-sequence, five-lemma, module-of-homomorphisms, first-ext-module, chain-complex, chain-map-and-induced-map, long-exact-homology-sequence, contractible-space, homotopy-equivalence, deformation-retraction, retraction, unit-sphere-in-rn, singular-homology, singular-homology-and-path-components, relative-singular-homology, homotopy-invariance-of-singular-homology, excision-theorem, singular-homology-of-balls-and-spheres, finite-cw-complex, homology-of-skeleta, cellular-homology, homology-of-projective-spaces, singular-cohomology, exact-sequences-in-singular-cohomology]
proof: full
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "27 Ext and UCT, Theorem 27.1, pp. 77–80, Example 27.4, p. 78; 38 Applications, p. 113"
    checked: original
    note: "출처의 정리는 주 아이디얼 정역 위의 자유 가군으로 된 모든 사슬 복합체를 다루고, 유한 CW 복합체라는 가정 없이 공간에 쓴다. 그 증명은 기저가 무한할 수 있는 자유 가군으로 가는 전사를 가르는 데서 시작한다. 이 항목은 유클리드 정역 위에서 사슬 가군마다 유한한 기저가 있는 경우만 (1)의 (iv)로 증명하고, 공간에는 (2)의 세포 사슬을 거쳐 옮긴다. 출처의 Ext¹ 은 자유 분해로 정한 것이고 이 항목은 유한 자유 표시마다의 Ext 를 쓴다. 77쪽은 갈라짐이 자연스럽지 않다고 적는데, 반례 '자연스럽게 고른 단면'이 같은 사실의 보기이다. Example 27.4 는 법 k 의 정수에서 N 으로 가는 Ext 가 N/kN 이라는 계산이고 예 '꼬임 성분을 손으로 읽기'의 답과 같은 꼴이다. 113쪽은 정수 계수에서 코호몰로지를 꼬임으로 나눈 것이 호몰로지를 꼬임으로 나눈 것의 쌍대라고 적으며, (5)의 자유 계수와 겹친다."
  - ref: chen-napkin
    loc: "Singular cohomology 장, Universal coefficient theorem 절과 그 설명·계산 예 절, tex/homology/cohomology.tex:213–458; 장 끝의 문제, tex/homology/cohomology.tex:786–804"
    checked: original
    note: "출처는 자유 아벨군의 사슬 복합체에서 정리를 증명 없이 적고, 호몰로지가 같다는 것을 까닭으로 세포 사슬의 쌍대로 코호몰로지를 계산해도 된다고 적는다. 이 항목의 (2)는 그 계산법을 정리를 거치지 않고 아무 가환환 계수에서 증명한다. 출처의 구면과 원환면 예 다음에 있는 0차와 1차의 보조정리는 (4)의 (i)의 마지막 문장과 겹친다. 클라인 병의 예는 2차 호몰로지가 0인데 2차 코호몰로지가 0이 아니라는 점에서 반례 '호몰로지가 영가군인 차수의 코호몰로지'의 실사영평면과 같은 현상이다. 319–320행도 이 현상을 말로 적는다. 288–304행은 법 n 의 정수에서 G 로 가는 Ext 가 G/nG 임을 자유 분해로 구하며, 예 '꼬임 성분을 손으로 읽기'와 겹친다. 장 끝의 문제 가운데 표수가 0 인 체에서 코호몰로지가 호몰로지의 쌍대라는 것은 (4)의 (ii)와 가깝고, 실사영공간의 법 2 코호몰로지를 구하는 것은 예 '실사영공간의 코호몰로지'와 확인 질문 '같은 공간을 법 2로'와 같은 대상이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8.2 절, Example 8.2.1, p.173; 8.4 절, Theorem 8.4.1, Example 8.4.1, Example 8.4.2, p.177"
    checked: original
    note: "Theorem 8.4.1 은 코호몰로지의 보편 계수 완전열이고, 두 예는 그것으로 원환면과 클라인 병의 코호몰로지를 구한다. Example 8.2.1 은 세포 사슬의 쌍대로 코호몰로지를 계산하며 (2)의 방법과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환, $D$는 [[euclidean-domain|유클리드 정역]]이고 $p$, $k$는 정수이다. 쌍대 복합체 $\operatorname{ModHom}_R(C, N)$과 그 코경계 사상, $H^p(X, A; N)$, 코사이클, 류 $[f]$, 유도 준동형, 평가 $\langle a, \xi \rangle$와 평가 준동형 $h$는 [[singular-cohomology|특이 코호몰로지]]의 것이고, 세 쌍의 연결 준동형 $\delta^p$는 [[exact-sequences-in-singular-cohomology|코호몰로지의 완전열과 절제]]의 것이다. 사슬 복합체, $Z_p(C)$, $B_p(C)$, $H_p(C)$는 [[chain-complex|R-가군의 사슬 복합체]]의 것, 사슬 사상과 유도 사상은 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것이다. 유한 자유 표시 $\varepsilon$, $\operatorname{Ext}_\varepsilon(N)$, 류 $[g]_\varepsilon$, $u^*_{\varepsilon_1,\varepsilon}$, $\operatorname{Ext}^1_D(M, N)$이라는 글자는 [[first-ext-module|유한생성 가군의 Ext¹]]의 것이다. 기저는 길이가 유한한 것으로 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것, 갈라진다는 말은 [[split-exact-sequence|갈라지는 짧은 완전열]]의 것, 꼬임 부분가군 $M_{\mathrm{tor}}$는 [[torsion-submodule|꼬임 부분가군]]의 것이다. 유한 CW 복합체, 부분 복합체, 뼈대 $X_k$는 [[finite-cw-complex|유한 CW 복합체]]의 것, 세포의 류 $[\mathsf{e}_j]$는 [[homology-of-skeleta|뼈대의 상대 호몰로지]]의 것, 세포 사슬 복합체 $C^{\mathrm{cell}}(X, A; R)$, $d_k$와 $\Theta_k$는 [[cellular-homology|세포 호몰로지]]의 것이다. 수축과 수축사상은 [[retraction|수축]]의 것이다.

**복합체의 평가.** $C$가 $R$-가군의 사슬 복합체이고 $N$이 $R$-가군이면, $f \in \operatorname{ModHom}_R(C_p, N)$이 코사이클일 때 $z \in Z_p(C)$에서의 값 $f(z)$는 $f$와 $z$의 류에만 달려 있다. $[f]$를, $[z]$에서의 값이 $f(z)$인 준동형으로 보내는 $R$-준동형을
$$
\begin{aligned}
&h_C : H^p(\operatorname{ModHom}_R(C, N)) \\
&\quad \to \operatorname{ModHom}_R(H_p(C), N)
\end{aligned}
$$
로 쓴다. $C = C(X, A; R)$이면 이것은 평가 준동형 $h$이다.

**표시로 재는 값.** $C$가 $D$-가군의 사슬 복합체이고 $H_{p-1}(C)$가 [[generated-submodule|유한생성]]이며
$$
\begin{aligned}
&\varepsilon :\ 0 \to K \xrightarrow{\ j\ } F \\
&\qquad \xrightarrow{\ \pi\ } H_{p-1}(C) \to 0
\end{aligned}
$$
이 유한 자유 표시라 하자. 모든 $x \in F$에서 $v(x)$의 류가 $\pi(x)$인 $D$-준동형 $v : F \to Z_{p-1}(C)$와, 모든 $y \in K$에서 $\partial w(y) = v(j(y))$인 $D$-준동형 $w : K \to C_p$의 쌍 $(v, w)$를 $\varepsilon$의 **올림**이라 한다. 아래 (1)의 (i)에 의해 올림 $(v, w)$와, $h_C[f] = 0$인 코사이클 $f$에 대하여
$$
\beta_\varepsilon[f] = [f \circ w]_\varepsilon
$$
으로 준동형 $\beta_\varepsilon : \operatorname{Ker} h_C \to \operatorname{Ext}_\varepsilon(N)$을 정한다.

다음이 성립한다.

1. (사슬 복합체) $C$, $C'$은 $D$-가군의 사슬 복합체, $N$은 $D$-가군이다.
   - (i) $H_{p-1}(C)$가 유한생성이고 $\varepsilon$이 그 유한 자유 표시이면 올림이 있고, $[f \circ w]_\varepsilon$은 류 $[f] \in \operatorname{Ker} h_C$에만 달려 있으며 올림과 $f$의 선택과 관계없다. $\beta_\varepsilon$은 $D$-준동형이다.
   - (ii) (자연성) $\varphi : C \to C'$이 사슬 사상이고 $a \in H^p(\operatorname{ModHom}_D(C', N))$이면 $h_C(\varphi^*a) = h_{C'}(a) \circ H_p(\varphi)$이다. $u = H_{p-1}(\varphi)$이고 $\varepsilon$, $\varepsilon_1$이 $H_{p-1}(C)$와 $H_{p-1}(C')$의 유한 자유 표시이면, $a \in \operatorname{Ker} h_{C'}$일 때
     $$
     \beta_\varepsilon(\varphi^*a) = u^*_{\varepsilon_1,\varepsilon}\bigl(\beta_{\varepsilon_1}(a)\bigr)
     $$
     이다. $\psi : N \to N'$이 $D$-준동형이면 $h_C$와 $\beta_\varepsilon$은 $\psi$가 유도하는 준동형과 맞바뀐다.
   - (iii) (보편 계수 완전열) 모든 $C_q$에 기저가 있다고 하자. 그러면 $H_{p-1}(C)$는 유한생성이고, 모든 유한 자유 표시 $\varepsilon$에서 $\beta_\varepsilon$은 동형사상이며
     $$
     \begin{aligned}
     0 &\to \operatorname{Ext}_\varepsilon(N) \\
     &\to H^p(\operatorname{ModHom}_D(C, N)) \\
     &\to \operatorname{ModHom}_D(H_p(C), N) \\
     &\to 0
     \end{aligned}
     $$
     은 갈라지는 짧은 완전열이다. 가운데의 두 화살표는 차례로 $\beta_\varepsilon^{-1}$과 $h_C$이다. $Z_p(C)$의 원소를 그대로 두는 $D$-준동형 $r : C_p \to Z_p(C)$가 있고, 그런 $r$마다 $\phi$를, $x \in C_p$에서의 값이 $\phi([r(x)])$인 코사이클의 류로 보내는 것은 단면이다.
2. (세포 코호몰로지) $N$은 $R$-가군, $X$는 유한 CW 복합체, $A$는 그 부분 복합체이고 $Y_k = X_k \cup A$라 하자.
   - (i) $A' \subseteq B$가 $X$의 부분 복합체이고 $B - A'$에 드는 세포의 차원이 모두 $k$이면, $H^p(B, A'; N)$은 $p \ne k$일 때 영가군이고
     $$
     \begin{aligned}
     &h : H^k(B, A'; N) \\
     &\ \to \operatorname{ModHom}_R( \\
     &\qquad H_k(B, A'; R), N)
     \end{aligned}
     $$
     은 동형사상이다. 곧 $H^k(B, A'; N)$의 원소는 세포의 류 $[\mathsf{e}_j]$에서의 값으로 정해지고 그 값은 마음대로 정할 수 있다.
   - (ii) $H^k(Y_k, Y_{k-1}; N)$을 $h$로 $\operatorname{ModHom}_R(C^{\mathrm{cell}}_k(X, A; R), N)$과 같은 것으로 보면, $Y_{k-1} \subseteq Y_k \subseteq Y_{k+1}$의 $\delta^k$는 부호 없이 $\phi$를 $\phi \circ d_{k+1}$로 보내는 준동형이다. 쌍대 복합체 $\operatorname{ModHom}_R(C^{\mathrm{cell}}(X, A; R), N)$을 **세포 코사슬 복합체**(cellular cochain complex)라 하고, 그 코호몰로지를 $(X, A)$의 **세포 코호몰로지**라 한다.
   - (iii) $H^k(X, A; N)$의 모든 원소는 $C_k(Y_{k-1}; R)$에서 $0$인 $f \in Z^k(X, A; N)$의 류이다. 그런 $f$마다, 상대 순환 $c \in C_k(Y_k; R)$의 류 $[c] \in C^{\mathrm{cell}}_k(X, A; R)$를 $f(c)$로 보내는 $\bar f$는 잘 정해지고 세포 코사슬 복합체의 코사이클이다. $[f]$를 $[\bar f]$로 보내는 함수
     $$
     \begin{aligned}
     &\Theta^k : H^k(X, A; N) \to \\
     &\ H^k\bigl(\operatorname{ModHom}_R( \\
     &\qquad C^{\mathrm{cell}}(X, A; R), N)\bigr)
     \end{aligned}
     $$
     가 정확히 하나 있고, 그것은 $R$-가군의 동형사상이다.
   - (iv) $a \in H^k(X, A; N)$이고 $\xi \in H_k(C^{\mathrm{cell}}(X, A; R))$이면 $\langle a, \Theta_k\xi \rangle$는 $\Theta^ka$의 $\xi$에서의 평가이다. $g : X \to X'$이 유한 CW 복합체 사이의 연속함수이고 부분 복합체 $A'$에 대하여 $g(A) \subseteq A'$, 모든 $k$에서 $g(X_k) \subseteq X'_k$이면, $b \in H^k(X', A'; N)$에 대하여 $\Theta^k(g^*b)$는 $\Theta'^kb$를 세포 사슬의 사상 $g_*$로 당긴 것이다.
   - (v) $A$에 들지 않는 $k$-세포의 개수를 $c_k$라 하자. $c_k = 0$이면 $H^k(X, A; N)$은 영가군이다. $c_{k-1} = c_{k+1} = 0$이면 $H_k(X, A; R) \cong R^{c_k}$이고 $h$는 동형사상이며 $H^k(X, A; N) \cong N^{c_k}$이다.
3. (유한 CW 복합체와 그 수축) $N$은 $D$-가군이고, 공간의 쌍 $(X, A)$가 다음 둘 가운데 하나를 만족한다고 하자.
   - (가) $X$는 유한 CW 복합체이고 $A$는 그 부분 복합체이다.
   - (나) $A = \emptyset$이고 $X$는 어떤 유한 CW 복합체의 수축이다.

   그러면 모든 $q$에서 $H_q(X, A; D)$는 유한생성이고
   $$
   \begin{aligned}
   &h : H^p(X, A; N) \\
   &\ \to \operatorname{ModHom}_D( \\
   &\qquad H_p(X, A; D), N)
   \end{aligned}
   $$
   은 전사이다. $H_{p-1}(X, A; D)$의 모든 유한 자유 표시 $\varepsilon$에서 $\beta_\varepsilon : \operatorname{Ker} h \to \operatorname{Ext}_\varepsilon(N)$은 동형사상이고, $\beta_\varepsilon^{-1}$과 $h$가 이루는 짧은 완전열은 갈라진다. 따라서
   $$
   \begin{aligned}
   &H^p(X, A; N) \\
   &\cong \operatorname{Ext}^1_D( \\
   &\qquad H_{p-1}(X, A; D), N) \\
   &\quad \oplus \operatorname{ModHom}_D( \\
   &\qquad H_p(X, A; D), N)
   \end{aligned}
   $$
   이다.
4. (꼬임과 체 계수) (3)의 가정을 그대로 두고 $H_q = H_q(X, A; D)$로 쓴다.
   - (i) $H_{p-1}$이 [[torsion-submodule|꼬임 없는 가군]]이면 $h$는 동형사상이다. 특히 $p \le 1$이고 $A = \emptyset$이면 그렇다.
   - (ii) $D$가 [[field|체]] $F$이면 $h$는 모든 $p$에서 동형사상이고
     $$
     \begin{aligned}
     &\dim_F H^p(X, A; F) \\
     &\quad = \dim_F H_p(X, A; F)
     \end{aligned}
     $$
     이며 이 수는 유한하다.
   - (iii) $0$이 아닌 $s \in D$가 $s\,(H_{p-1})_{\mathrm{tor}} = \{0\}$을 만족하면 $s \operatorname{Ker} h = \{0\}$이다. 그런 $s$는 늘 있으므로 $\operatorname{Ker} h$는 꼬임 가군이다. $N$이 꼬임 없는 가군이면 $\operatorname{Ker} h = H^p(X, A; N)_{\mathrm{tor}}$이다.
5. (정수 계수) (3)의 가정에서 $D = N = \mathbb{Z}$라 하고, $H_q = H_q(X, A; \mathbb{Z})$의 자유 계수를 $b_q$라 하자. 그러면 모든 $p$에서
   $$
   \begin{aligned}
   &H^p(X, A; \mathbb{Z}) \\
   &\quad \cong \mathbb{Z}^{b_p} \oplus (H_{p-1})_{\mathrm{tor}}
   \end{aligned}
   $$
   이다. $H^p(X, A; \mathbb{Z})_{\mathrm{tor}} = \operatorname{Ker} h$는 $(H_{p-1})_{\mathrm{tor}}$와 동형인 유한군이고, $h$는 동형사상
   $$
   \begin{aligned}
   &H^p(X, A; \mathbb{Z}) / H^p(X, A; \mathbb{Z})_{\mathrm{tor}} \\
   &\quad \to \operatorname{ModHom}_{\mathbb{Z}}(H_p, \mathbb{Z})
   \end{aligned}
   $$
   를 유도한다.
:::

:::english
Let $R$ be a commutative ring with identity, $D$ a Euclidean domain and $p$, $k$ integers. The dual complex $\operatorname{ModHom}_R(C, N)$ with its coboundary, $H^p(X, A; N)$, cocycles, classes $[f]$, induced homomorphisms, the evaluation $\langle a, \xi \rangle$ and the evaluation homomorphism $h$ are those of singular cohomology, and the connecting homomorphism $\delta^p$ of a triple is that of the exact sequences in singular cohomology. Chain complexes, $Z_p(C)$, $B_p(C)$, $H_p(C)$, chain maps and induced maps are as usual. Finite free presentations $\varepsilon$, $\operatorname{Ext}_\varepsilon(N)$, classes $[g]_\varepsilon$, $u^*_{\varepsilon_1,\varepsilon}$ and the expression $\operatorname{Ext}^1_D(M, N)$ are those of the first Ext module. Bases have finite length, splitting is that of short exact sequences, and $M_{\mathrm{tor}}$ is the torsion submodule. Finite CW complexes, subcomplexes, skeleta $X_k$, classes of cells $[\mathsf{e}_j]$, the cellular chain complex $C^{\mathrm{cell}}(X, A; R)$, $d_k$ and $\Theta_k$ are those of the entries on finite CW complexes, the relative homology of skeleta and cellular homology. Retracts and retractions are those of the entry on retractions.

**Evaluation for a complex.** Let $C$ be a chain complex of $R$-modules and $N$ an $R$-module. If $f \in \operatorname{ModHom}_R(C_p, N)$ is a cocycle, its value $f(z)$ at $z \in Z_p(C)$ depends only on the classes of $f$ and $z$. We write
$$
\begin{aligned}
&h_C : H^p(\operatorname{ModHom}_R(C, N)) \\
&\quad \to \operatorname{ModHom}_R(H_p(C), N)
\end{aligned}
$$
for the $R$-homomorphism sending $[f]$ to the homomorphism whose value at $[z]$ is $f(z)$. For $C = C(X, A; R)$ this is the evaluation homomorphism $h$.

**The value measured by a presentation.** Let $C$ be a chain complex of $D$-modules with $H_{p-1}(C)$ finitely generated, and let
$$
\begin{aligned}
&\varepsilon :\ 0 \to K \xrightarrow{\ j\ } F \\
&\qquad \xrightarrow{\ \pi\ } H_{p-1}(C) \to 0
\end{aligned}
$$
be a finite free presentation. A pair $(v, w)$ of $D$-homomorphisms $v : F \to Z_{p-1}(C)$, such that the class of $v(x)$ is $\pi(x)$ for all $x \in F$, and $w : K \to C_p$, such that $\partial w(y) = v(j(y))$ for all $y \in K$, is called a **lift** of $\varepsilon$. By item (1)(i) below, for a lift $(v, w)$ and a cocycle $f$ with $h_C[f] = 0$,
$$
\beta_\varepsilon[f] = [f \circ w]_\varepsilon
$$
defines a homomorphism $\beta_\varepsilon : \operatorname{Ker} h_C \to \operatorname{Ext}_\varepsilon(N)$.

The following hold.

1. (Chain complexes) Let $C$, $C'$ be chain complexes of $D$-modules and $N$ a $D$-module.
   - (i) If $H_{p-1}(C)$ is finitely generated and $\varepsilon$ is a finite free presentation of it, then a lift exists, and $[f \circ w]_\varepsilon$ depends only on the class $[f] \in \operatorname{Ker} h_C$, not on the choices of the lift and of $f$. The map $\beta_\varepsilon$ is a $D$-homomorphism.
   - (ii) (Naturality) If $\varphi : C \to C'$ is a chain map and $a \in H^p(\operatorname{ModHom}_D(C', N))$, then $h_C(\varphi^*a) = h_{C'}(a) \circ H_p(\varphi)$. If $u = H_{p-1}(\varphi)$ and $\varepsilon$, $\varepsilon_1$ are finite free presentations of $H_{p-1}(C)$ and $H_{p-1}(C')$, then for $a \in \operatorname{Ker} h_{C'}$
     $$
     \beta_\varepsilon(\varphi^*a) = u^*_{\varepsilon_1,\varepsilon}\bigl(\beta_{\varepsilon_1}(a)\bigr).
     $$
     If $\psi : N \to N'$ is a $D$-homomorphism, $h_C$ and $\beta_\varepsilon$ commute with the homomorphisms induced by $\psi$.
   - (iii) (Universal coefficient sequence) Suppose every $C_q$ has a basis. Then $H_{p-1}(C)$ is finitely generated, $\beta_\varepsilon$ is an isomorphism for every finite free presentation $\varepsilon$, and
     $$
     \begin{aligned}
     0 &\to \operatorname{Ext}_\varepsilon(N) \\
     &\to H^p(\operatorname{ModHom}_D(C, N)) \\
     &\to \operatorname{ModHom}_D(H_p(C), N) \\
     &\to 0
     \end{aligned}
     $$
     is a split short exact sequence, where the two middle arrows are $\beta_\varepsilon^{-1}$ and $h_C$ in this order. There is a $D$-homomorphism $r : C_p \to Z_p(C)$ fixing the elements of $Z_p(C)$, and for each such $r$, sending $\phi$ to the class of the cocycle with value $\phi([r(x)])$ at $x \in C_p$ is a section.
2. (Cellular cohomology) Let $N$ be an $R$-module, $X$ a finite CW complex, $A$ a subcomplex and $Y_k = X_k \cup A$.
   - (i) If $A' \subseteq B$ are subcomplexes of $X$ and all cells in $B - A'$ have dimension $k$, then $H^p(B, A'; N)$ is zero for $p \ne k$, and
     $$
     \begin{aligned}
     &h : H^k(B, A'; N) \\
     &\ \to \operatorname{ModHom}_R( \\
     &\qquad H_k(B, A'; R), N)
     \end{aligned}
     $$
     is an isomorphism. That is, an element of $H^k(B, A'; N)$ is determined by its values on the classes of cells $[\mathsf{e}_j]$, and these values can be prescribed arbitrarily.
   - (ii) If $H^k(Y_k, Y_{k-1}; N)$ is identified with $\operatorname{ModHom}_R(C^{\mathrm{cell}}_k(X, A; R), N)$ by $h$, then $\delta^k$ of $Y_{k-1} \subseteq Y_k \subseteq Y_{k+1}$ is, without any sign, the homomorphism sending $\phi$ to $\phi \circ d_{k+1}$. The dual complex $\operatorname{ModHom}_R(C^{\mathrm{cell}}(X, A; R), N)$ is called the **cellular cochain complex**, and its cohomology the **cellular cohomology** of $(X, A)$.
   - (iii) Every element of $H^k(X, A; N)$ is the class of some $f \in Z^k(X, A; N)$ that is $0$ on $C_k(Y_{k-1}; R)$. For each such $f$, the map $\bar f$ sending the class $[c] \in C^{\mathrm{cell}}_k(X, A; R)$ of a relative cycle $c \in C_k(Y_k; R)$ to $f(c)$ is well defined and is a cocycle of the cellular cochain complex. There is exactly one map
     $$
     \begin{aligned}
     &\Theta^k : H^k(X, A; N) \to \\
     &\ H^k\bigl(\operatorname{ModHom}_R( \\
     &\qquad C^{\mathrm{cell}}(X, A; R), N)\bigr)
     \end{aligned}
     $$
     sending $[f]$ to $[\bar f]$, and it is an isomorphism of $R$-modules.
   - (iv) If $a \in H^k(X, A; N)$ and $\xi \in H_k(C^{\mathrm{cell}}(X, A; R))$, then $\langle a, \Theta_k\xi \rangle$ is the evaluation of $\Theta^ka$ at $\xi$. If $g : X \to X'$ is a continuous map between finite CW complexes with $g(A) \subseteq A'$ for a subcomplex $A'$ and $g(X_k) \subseteq X'_k$ for all $k$, then for $b \in H^k(X', A'; N)$ the element $\Theta^k(g^*b)$ is the pullback of $\Theta'^kb$ by the map $g_*$ of cellular chains.
   - (v) Let $c_k$ be the number of $k$-cells not in $A$. If $c_k = 0$, then $H^k(X, A; N)$ is zero. If $c_{k-1} = c_{k+1} = 0$, then $H_k(X, A; R) \cong R^{c_k}$, $h$ is an isomorphism and $H^k(X, A; N) \cong N^{c_k}$.
3. (Finite CW complexes and their retracts) Let $N$ be a $D$-module and suppose the pair $(X, A)$ satisfies one of the following.
   - (a) $X$ is a finite CW complex and $A$ is a subcomplex.
   - (b) $A = \emptyset$ and $X$ is a retract of some finite CW complex.

   Then $H_q(X, A; D)$ is finitely generated for all $q$, and
   $$
   \begin{aligned}
   &h : H^p(X, A; N) \\
   &\ \to \operatorname{ModHom}_D( \\
   &\qquad H_p(X, A; D), N)
   \end{aligned}
   $$
   is surjective. For every finite free presentation $\varepsilon$ of $H_{p-1}(X, A; D)$ the map $\beta_\varepsilon : \operatorname{Ker} h \to \operatorname{Ext}_\varepsilon(N)$ is an isomorphism, and the short exact sequence formed by $\beta_\varepsilon^{-1}$ and $h$ splits. Hence
   $$
   \begin{aligned}
   &H^p(X, A; N) \\
   &\cong \operatorname{Ext}^1_D( \\
   &\qquad H_{p-1}(X, A; D), N) \\
   &\quad \oplus \operatorname{ModHom}_D( \\
   &\qquad H_p(X, A; D), N).
   \end{aligned}
   $$
4. (Torsion and field coefficients) Keep the assumptions of (3) and write $H_q = H_q(X, A; D)$.
   - (i) If $H_{p-1}$ is torsion-free, then $h$ is an isomorphism. In particular this holds if $p \le 1$ and $A = \emptyset$.
   - (ii) If $D$ is a field $F$, then $h$ is an isomorphism for all $p$, and
     $$
     \begin{aligned}
     &\dim_F H^p(X, A; F) \\
     &\quad = \dim_F H_p(X, A; F),
     \end{aligned}
     $$
     which is finite.
   - (iii) If a nonzero $s \in D$ satisfies $s\,(H_{p-1})_{\mathrm{tor}} = \{0\}$, then $s \operatorname{Ker} h = \{0\}$. Such an $s$ always exists, so $\operatorname{Ker} h$ is a torsion module. If $N$ is torsion-free, then $\operatorname{Ker} h = H^p(X, A; N)_{\mathrm{tor}}$.
5. (Integer coefficients) In (3) let $D = N = \mathbb{Z}$ and let $b_q$ be the free rank of $H_q = H_q(X, A; \mathbb{Z})$. Then for all $p$
   $$
   \begin{aligned}
   &H^p(X, A; \mathbb{Z}) \\
   &\quad \cong \mathbb{Z}^{b_p} \oplus (H_{p-1})_{\mathrm{tor}}.
   \end{aligned}
   $$
   The group $H^p(X, A; \mathbb{Z})_{\mathrm{tor}} = \operatorname{Ker} h$ is finite and isomorphic to $(H_{p-1})_{\mathrm{tor}}$, and $h$ induces an isomorphism
   $$
   \begin{aligned}
   &H^p(X, A; \mathbb{Z}) / H^p(X, A; \mathbb{Z})_{\mathrm{tor}} \\
   &\quad \to \operatorname{ModHom}_{\mathbb{Z}}(H_p, \mathbb{Z}).
   \end{aligned}
   $$
:::

## 직관

코호몰로지류는 호몰로지류마다 값을 하나씩 줍니다. 그렇다면 값을 모두 알 때 류도 정해질까요? 또 값을 마음대로 정해도 그런 류가 있을까요? 평가 준동형 $h$의 핵과 전사성을 묻는 것입니다.

코사이클 $f$의 값이 모든 순환에서 $0$이라고 합시다. 그러면 $f(x)$는 $x$의 경계에만 달려 있으므로, $f$는 경계들 위의 준동형을 경계 사상에 이은 것입니다. 그 준동형을 한 차수 아래의 순환 전체로 넓힐 수 있으면, 사슬 전체로도 넓혀서 $f$가 코경계임을 알 수 있습니다. 넓힐 수 없을 때가 문제입니다. 순환 $z$ 자신은 경계가 아닌데 $mz$가 경계 $\partial e$이면, $f(e)$가 $m$으로 나누어지지 않을 때 $z$에서의 값을 정할 길이 없습니다. 그래서 $h$가 놓치는 것은 한 차수 아래의 꼬임이 만드는 부분이고, 그것을 재는 것이 $\operatorname{Ext}$입니다.

진술의 $\beta_\varepsilon$은 이 나머지를 읽는 방법입니다. $v$는 호몰로지의 생성원을 순환으로 대표하고, $w$는 관계 하나마다 그것을 경계로 만드는 사슬을 고릅니다. 앞의 보기라면 $w$가 고르는 사슬이 $e$입니다. $f$를 거기서 읽은 값 가운데 생성원에서의 값으로 설명되는 만큼을 버리면 됩니다.

이 계산은 기저가 유한한 사슬 가군에서 합니다. 준동형을 넓히거나 완전열을 가르려면 기저마다 원소를 하나씩 골라야 하는데, 기저가 유한하면 유한 번만 고르면 되기 때문입니다. 특이 사슬 가군의 기저는 대개 무한합니다. 그래서 공간을 다룰 때는 (2)에서 세포 사슬로 옮겨 갑니다. 공 $\mathbb{B}^k$를 구면 $\mathbb{S}^{k-1}$에 대해 보면 코호몰로지가 한 차수에만 있고 그 원소는 표준 생성원에서의 값으로 정해집니다. 유한 CW 복합체는 이런 조각을 유한 번 붙인 것이므로 코호몰로지도 세포에 값을 매기는 일로 바뀝니다. 코경계 사상은 경계 행렬을 전치한 것입니다.

(3)의 (나)는 유한 CW 복합체가 아닌 공간에도 정리를 쓰게 해 줍니다. $X$가 $K$의 수축이면 $X$의 코호몰로지는 $K$의 코호몰로지의 한 조각이고, 평가도 $\beta_\varepsilon$도 그 조각을 지킵니다. 이 항목은 (3)의 가정이 없는 공간에서 $h$가 전사인지는 말하지 않습니다.

[[universal-coefficients-for-torsion-free-complexes|꼬임 없는 사슬 복합체의 보편 계수 정리]]에서는 $\operatorname{Tor}$가 몫 쪽에 있었습니다. 여기서는 화살표가 뒤집혀 $\operatorname{Ext}$가 부분가군 쪽에 있습니다.

## 증명

:::idea
$h_C[f] = 0$이면 $f$는 $B_{p-1}(C)$ 위의 준동형에서 온다. 기저가 유한하면 $C_p$와 $C_{p-1}$에서 순환 가군을 떼어 낼 수 있으므로 (1)은 그 준동형을 넓히는 문제가 된다. (2)에서는 평가 준동형이 동형이라는 성질을 점에서 공으로, 공에서 세포들로 옮긴다. 세포마다 특이 사슬을 하나씩 골라 만든 사슬 사상이 (1)의 결론을 공간으로 옮긴다.
:::

:::hint
$f$가 $Z_p(C)$에서 $0$이면 $f \circ w$는 $w$에 순환을 더해도 바뀌지 않는다. $v$를 바꾸면 $f \circ w$는 얼마나 바뀌는가?
:::

:::hint
$k \ge 1$일 때 $\mathbb{S}^{k-1}$의 아래쪽 반을 $P$라 하자. $P \subseteq \mathbb{S}^{k-1} \subseteq \mathbb{B}^k$의 긴 완전열에서 영가군이 되는 것은 무엇인가? $\mathbb{S}^{k-1} - P$는 세포 몇 개인가?
:::

:::hint
$X$가 $K$의 수축이고 $i$가 포함함수, $r$가 수축사상이면 $i^* \circ r^*$는 항등함수이다. $\phi \circ r_*$를 $K$에서 실현한 뒤 $i^*$를 쓴다.
:::

:::proof
$\partial$은 사슬의 경계 사상이다. 길이가 유한한 기저를 갖는 가군에서 나가는 준동형은 기저에서의 값으로 정해지고 그 값은 마음대로 정할 수 있다([[free-module|자유 가군과 기저의 보편 성질]]의 (2)). 따라서 그런 가군에서 전사 준동형의 공역으로 가는 준동형은 기저의 원소마다 원상을 하나씩, 유한 번 골라 올릴 수 있다.

**(1)의 (i).** $F$에는 기저가 있으므로 $Z_{p-1}(C) \to H_{p-1}(C)$를 거쳐 $\pi$를 올린 $v$가 있다. $y \in K$이면 $v(j(y))$의 류는 $\pi(j(y)) = 0$이므로 $v(j(y)) \in B_{p-1}(C)$이다. $K$는 $F$의 부분가군 $j(K)$와 동형이므로 기저가 있고([[submodules-of-free-module-over-euclidean-domain|유클리드 정역 위 자유 가군의 부분가군]]의 (1)), 전사 $\partial : C_p \to B_{p-1}(C)$를 거쳐 $v \circ j$를 올린 $w$가 있다.

$h_C[f] = 0$이라는 것은 $f$가 $Z_p(C)$에서 $0$이라는 것이다. $f$를 고정하고 $(v', w')$도 올림이라 하자. $v' - v$의 값은 $B_{p-1}(C)$에 들므로 $\partial \circ x = v' - v$인 $x : F \to C_p$가 있다. $\partial \circ (w' - w - x \circ j) = 0$이므로 $w' - w - x \circ j$의 값은 순환이고, $f \circ w' - f \circ w = (f \circ x) \circ j$이다. 곧 $[f \circ w']_\varepsilon = [f \circ w]_\varepsilon$이다. $f' = f + g \circ \partial$이고 $g \in \operatorname{ModHom}_D(C_{p-1}, N)$이면 $f' \circ w = f \circ w + (g \circ v) \circ j$이므로 역시 류가 같다. $f \circ w$는 $f$에 대하여 선형이므로 $\beta_\varepsilon$은 $D$-준동형이다.

**(1)의 (ii).** $a = [f]$이고 $z \in Z_p(C)$이면 $(f \circ \varphi_p)(z) = f(\varphi_p(z))$이므로 첫 식이 나온다. 특히 $\varphi^*$는 $\operatorname{Ker} h_{C'}$을 $\operatorname{Ker} h_C$로 보낸다. $\varepsilon_1 : 0 \to K_1 \xrightarrow{j_1} F_1 \xrightarrow{\pi_1} H_{p-1}(C') \to 0$의 올림을 $(v_1, w_1)$이라 하고, $\pi_1 \circ q = u \circ \pi$인 $q : F \to F_1$과 $j_1 \circ q_K = q \circ j$인 $q_K : K \to K_1$을 잡는다([[first-ext-module|유한생성 가군의 Ext¹]]의 (2)의 (i)). $x \in F$에서 $\varphi(v(x))$와 $v_1(q(x))$의 류는 모두 $u(\pi(x))$이므로, $\partial \circ x_1 = \varphi_{p-1} \circ v - v_1 \circ q$인 $x_1 : F \to C'_p$가 있다. 그러면
$$
\begin{aligned}
&\partial \circ (\varphi_p \circ w - w_1 \circ q_K - x_1 \circ j) \\
&= \varphi_{p-1} \circ v \circ j - v_1 \circ j_1 \circ q_K \\
&\quad - \varphi_{p-1} \circ v \circ j + v_1 \circ q \circ j = 0
\end{aligned}
$$
이다. $a \in \operatorname{Ker} h_{C'}$이면 $f$는 $Z_p(C')$에서 $0$이므로
$$
\begin{aligned}
&f \circ \varphi_p \circ w \\
&\quad = f \circ w_1 \circ q_K + (f \circ x_1) \circ j
\end{aligned}
$$
이고, 그 류는 $[f \circ w_1 \circ q_K]_\varepsilon = u^*_{\varepsilon_1,\varepsilon}[f \circ w_1]_{\varepsilon_1}$이다. $\psi$에 관한 말은 $(\psi \circ f)(z) = \psi(f(z))$와 $(\psi \circ f) \circ w = \psi \circ (f \circ w)$이다.

**(1)의 (iii).** $Z_q = Z_q(C)$, $B_q = B_q(C)$로 쓴다. 이들은 기저가 있는 가군의 부분가군이므로 기저가 있고, $H_{p-1}(C)$는 $Z_{p-1}$의 몫이므로 유한생성이다. 모든 $q$에서 $0 \to Z_q \to C_q \xrightarrow{\partial} B_{q-1} \to 0$은 짧은 완전열이고 $B_{q-1}$에 기저가 있으므로 갈라진다([[split-exact-sequence|갈라지는 짧은 완전열]]의 (4)). 따라서 $Z_q$의 원소를 그대로 두는 $r_q : C_q \to Z_q$와 $\partial \circ w_q$가 항등함수인 $w_q : B_{q-1} \to C_q$가 있다(같은 항목의 (1)).

$r = r_p$이고 $\phi \in \operatorname{ModHom}_D(H_p(C), N)$이라 하자. $f(x) = \phi([r(x)])$로 두면 $f(\partial y) = \phi([\partial y]) = 0$이므로 $f$는 코사이클이고, $z \in Z_p$에서 $f(z) = \phi([z])$이다. 곧 $h_C[f] = \phi$이고, $\phi$를 $[f]$로 보내는 것은 $D$-준동형이다. 그러므로 $h_C$는 전사이고 이 대응이 단면이다.

$\varepsilon$, $\varepsilon'$이 $H_{p-1}(C)$의 유한 자유 표시이면 (ii)를 항등 사슬 사상에 써서 $\beta_{\varepsilon'} = i^*_{\varepsilon,\varepsilon'} \circ \beta_\varepsilon$을 얻는다. $i$는 $H_{p-1}(C)$의 항등함수이고 $i^*_{\varepsilon,\varepsilon'}$은 동형사상이므로(유한생성 가군의 Ext¹의 (2)의 (iii)) 표시 하나에서 $\beta_\varepsilon$이 동형사상임을 보이면 된다. $0 \to B_{p-1} \xrightarrow{j} Z_{p-1} \to H_{p-1}(C) \to 0$을 쓰자. $v$를 항등함수로, $w = w_p$로 두면 올림이다.

*단사.* $f$가 $Z_p$에서 $0$이고 $f \circ w = t \circ j$, $t : Z_{p-1} \to N$이라 하자. $x \in C_p$이면 $x - w(\partial x) \in Z_p$이므로 $f(x) = f(w(\partial x)) = t(\partial x)$이다. $g = t \circ r_{p-1} : C_{p-1} \to N$으로 두면 $f = g \circ \partial$이므로 $[f] = 0$이다.

*전사.* $e : B_{p-1} \to N$이 $D$-준동형이면 $f = e \circ \partial : C_p \to N$은 코사이클이고 $Z_p$에서 $0$이며 $f \circ w = e$이다.

따라서 $\beta_\varepsilon^{-1}$의 상은 $\operatorname{Ker} h_C$이고 (iii)의 열은 갈라지는 짧은 완전열이다.

**(2)의 (i).** 쌍 $(X, A)$에서 $h : H^p(X, A; N) \to \operatorname{ModHom}_R(H_p(X, A; R), N)$이 모든 $p$에서 동형사상이면 $(X, A)$를 *좋은 쌍*이라 하자. 이 단락에서 $X$와 $A$는 아무 공간의 쌍이다. 다음 넷을 쓴다.

(가) 쌍의 사상 $g : (X, A) \to (X', A')$이 모든 $p$에서 동형사상 $H_p(X, A; R) \to H_p(X', A'; R)$와 $H^p(X', A'; N) \to H^p(X, A; N)$을 유도하면, 한쪽이 좋은 쌍인 것과 다른 쪽이 좋은 쌍인 것은 같다. 특이 코호몰로지의 (6)의 (ii)에 의해 $h(g^*a) = h(a) \circ g_*$이기 때문이다.

(나) $A \subseteq B \subseteq X$이고 모든 $H_p(X, A; R)$와 $H^p(X, A; N)$이 영가군이면, $(B, A)$가 좋은 쌍일 때 $(X, B)$도 좋은 쌍이다. 세 쌍의 긴 완전열에 의해 $\delta^p : H^p(B, A; N) \to H^{p+1}(X, B; N)$과 $\delta_{p+1} : H_{p+1}(X, B; R) \to H_p(B, A; R)$는 동형사상이고, 코호몰로지의 완전열과 절제의 (8)의 (i)에 의해 $h(\delta^pa) = h(a) \circ \delta_{p+1}$이다.

(다) $X$가 서로소인 열린집합 $X_1, \dots, X_m$의 합집합이고 $A_i \subseteq X_i$, $A = A_1 \cup \dots \cup A_m$이며 모든 $(X_i, A_i)$가 좋은 쌍이면 $(X, A)$도 좋은 쌍이다. 특이 코호몰로지의 (7)과 [[relative-singular-homology|상대 특이 호몰로지]]의 (7)의 동형사상으로 옮기고 [[module-of-homomorphisms|준동형의 가군]]의 (4)를 쓰면 $h$는 성분마다의 $h$가 된다.

(라) $(X, X)$는 두 가군이 모두 영가군이므로 좋은 쌍이다. 한 점 공간 $P$에 대한 $(P, \emptyset)$은 특이 코호몰로지의 (5)와 (6)의 (iii)에 의해 좋은 쌍이다. $p \ne 0$이면 $H_p(P; R)$도 영가군이기 때문이다.

*세포로 옮기기.* $(\mathbb{B}^k, \mathbb{S}^{k-1})$이 좋은 쌍이면 (i)의 $(B, A')$도 좋은 쌍임을 보인다. $B - A'$에 드는 세포를 $\mathsf{e}_1, \dots, \mathsf{e}_m$, 특성 사상을 $\Phi_1, \dots, \Phi_m$이라 하자. 이들은 $B$의 열린집합이다([[finite-cw-complex|유한 CW 복합체]]의 (3)). $m = 0$이면 $B = A'$이므로 (라)이다. $m \ge 1$이라 하자. $k = 0$이면 $\mathsf{e}_i$들은 한 점이고, $A'$은 닫힌집합인 유한 개의 점을 뺀 것이어서 열려 있으므로 (다)와 (라)에서 나온다. $k \ge 1$이라 하고 $D_0$을 중심 $\Phi_i(0)$들의 집합, $V = B - D_0$, $U = \mathbb{B}^k - \{0\}$이라 하자. 유한 CW 복합체의 (5)에 의해 $V$는 열린집합이고 $A'$으로 변형 수축된다. $U$는 $\mathbb{S}^{k-1}$로 변형 수축된다([[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (2)의 호모토피를 제한한다). 포함함수들
$$
\begin{aligned}
&(B, A') \to (B, V) \\
&\quad \leftarrow (B - A', V - A'), \\
&(\mathbb{B}^k, \mathbb{S}^{k-1}) \to (\mathbb{B}^k, U) \\
&\quad \leftarrow (\mathring{\mathbb{B}}^k, \mathring{\mathbb{B}}^k - \{0\})
\end{aligned}
$$
은 호몰로지에 동형사상을 유도한다([[excision-theorem|절제 정리]]의 (3)). 코호몰로지에서도 그렇다. 첫 줄의 첫 화살표는, $H^q(V; N) \to H^q(A'; N)$과 $H^q(B; N)$의 항등함수가 동형사상이므로 두 쌍의 긴 완전열과 [[five-lemma|다섯 보조정리]]의 (3)에 의해 동형사상을 유도하고, 둘째 화살표는 $A'$이 닫혀 있고 $V$가 열려 있으므로 절제(코호몰로지의 완전열과 절제의 (4)의 (i))에 의해 그렇다. 둘째 줄도 같다. 그러므로 (가)에 의해 $(\mathring{\mathbb{B}}^k, \mathring{\mathbb{B}}^k - \{0\})$은 좋은 쌍이고, 위상동형사상 $\Phi_i : \mathring{\mathbb{B}}^k \to \mathsf{e}_i$로 옮긴 $(\mathsf{e}_i, \mathsf{e}_i - \{\Phi_i(0)\})$도 그렇다. (다)에 의해 $(B - A', V - A')$이, (가)에 의해 $(B, V)$와 $(B, A')$이 차례로 좋은 쌍이다.

*공.* $(\mathbb{B}^k, \mathbb{S}^{k-1})$이 좋은 쌍임을 $k \ge 0$에 대한 귀납으로 보인다. $k = 0$이면 (라)이다. $k \ge 1$이라 하고 $P = \{x \in \mathbb{S}^{k-1} : x_k \le 0\}$으로 두자. 앞의 $k - 1$개의 좌표만 남기는 함수는 $P$에서 $\mathbb{B}^{k-1}$로의 위상동형사상이므로($k = 1$이면 둘 다 한 점이다) $P$와 $\mathbb{B}^k$는 축약가능하다(단위구면의 (6)). 포함함수 $P \to \mathbb{B}^k$는 축약가능한 공간 사이의 연속함수이므로, $P$로 가는 상수함수를 호모토피 역사상으로 하는 호모토피 동치사상이다([[contractible-space|축약가능한 공간]]의 (1)). 따라서 호몰로지와 코호몰로지에 동형사상을 유도하고, 쌍 $(\mathbb{B}^k, P)$의 긴 완전열에 의해 $H_p(\mathbb{B}^k, P; R)$와 $H^p(\mathbb{B}^k, P; N)$은 모두 영가군이다. 한편 $k \ge 2$이면 유한 CW 복합체의 (7)의 (ii)의 세포 구조에서, $k = 1$이면 $\mathbb{S}^0$의 두 점을 세포로 하는 구조에서 $P$는 $\mathbb{S}^{k-1}$의 부분 복합체이고 $\mathbb{S}^{k-1} - P$는 $(k-1)$-세포 하나이다. 귀납 가정과 *세포로 옮기기*에 의해 $(\mathbb{S}^{k-1}, P)$는 좋은 쌍이고, $P \subseteq \mathbb{S}^{k-1} \subseteq \mathbb{B}^k$에 (나)를 쓰면 $(\mathbb{B}^k, \mathbb{S}^{k-1})$은 좋은 쌍이다.

그러므로 (i)의 $(B, A')$은 좋은 쌍이다. $p \ne k$이면 $H_p(B, A'; R)$가 영가군이므로([[homology-of-skeleta|뼈대의 상대 호몰로지]]의 (2)) $H^p(B, A'; N)$도 영가군이다. $H_k(B, A'; R)$는 $[\mathsf{e}_j]$들을 기저로 가지므로 마지막 문장이 나온다.

**(2)의 (ii).** $\xi \in C^{\mathrm{cell}}_{k+1}(X, A; R) = H_{k+1}(Y_{k+1}, Y_k; R)$이면 코호몰로지의 완전열과 절제의 (8)의 (i)에 의해 $\langle \delta^ka, \xi \rangle = \langle a, d_{k+1}\xi \rangle$이다.

**대표 사슬.** $A$에 들지 않는 세포 $\mathsf{e}_j$마다 그 차원을 $k$라 할 때, 사슬 $c_j \in C_k(Y_k; R)$를 골라 다음이 성립하게 할 수 있다.
$$
\begin{gathered}
\partial c_j \in C_{k-1}(Y_{k-1}; R), \\
[c_j] = [\mathsf{e}_j] \in C^{\mathrm{cell}}_k(X, A; R), \\
\partial c_j - \sum_i a_{ij}c_i \in C_{k-1}(A; R)
\end{gathered}
$$
여기서 $d_k[\mathsf{e}_j] = \sum_i a_{ij}[\mathsf{e}_i]$이고 $i$는 $A$에 들지 않는 $(k-1)$-세포의 번호이다. 차원 $k$에 대한 귀납으로 세포마다 유한 번 고른다. 먼저 $[\mathsf{e}_j]$를 나타내는 상대 순환 $c \in C_k(Y_k; R)$를 고른다. $d_k[c] = [\partial c]$이므로
$$
\begin{aligned}
&\partial c - \sum_i a_{ij}c_i = \partial x + y, \\
&x \in C_k(Y_{k-1}; R), \\
&y \in C_{k-1}(Y_{k-2}; R)
\end{aligned}
$$
인 $x$, $y$가 있다. 귀납 가정에 의해 $\partial y = -\sum_i a_{ij}\partial c_i$는 $C_{k-2}(A; R)$의 원소를 빼고 $-\sum_l \bigl(\sum_i a_{li}a_{ij}\bigr)c_l$과 같고, 괄호 안은 $d_{k-1} \circ d_k = 0$이므로 $0$이다. 곧 $y$는 $(Y_{k-2}, A)$의 상대 순환이다. $H_{k-1}(Y_{k-2}, A; R)$는 영가군이므로(뼈대의 상대 호몰로지의 (3)의 (i)) $y = \partial x' + y'$인 $x' \in C_k(Y_{k-2}; R)$와 $y' \in C_{k-1}(A; R)$가 있다. $c_j = c - x - x'$으로 두면 $x, x' \in C_k(Y_{k-1}; R)$이므로 $[c_j] = [c]$이고, $\partial c_j - \sum_i a_{ij}c_i = y'$이다.

$[\mathsf{e}_j]$를 $c_j$의 잉여류로 보내는 $R$-준동형들은 사슬 사상 $T : C^{\mathrm{cell}}(X, A; R) \to C(X, A; R)$를 이룬다. $\xi = \sum_j r_j[\mathsf{e}_j]$가 $k$차 순환이면 $c = \sum_j r_jc_j$는 $C_k(Y_k; R)$의 원소이고 $[c] = \xi$이며, $\partial c$는 $\sum_i \bigl(\sum_j a_{ij}r_j\bigr)c_i = 0$과 $C_{k-1}(A; R)$의 원소만큼 다르다. 그러므로 $\Theta_k$의 정의에서 $H_k(T) = \Theta_k$이고, 이것은 동형사상이다.

**(2)의 (iii).** $f \in C^k(X, A; N)$을 $[\mathsf{e}_j]$에서의 값이 $f(c_j)$인 준동형으로 보내는 사슬 사상
$$
\begin{aligned}
T^* :\ &C^*(X, A; N) \\
&\to \operatorname{ModHom}_R( \\
&\qquad C^{\mathrm{cell}}(X, A; R), N)
\end{aligned}
$$
이 코호몰로지에 동형사상을 유도함을 보인다. $m \ge -1$이라 하자. $C^{\mathrm{cell}}(Y_m, A; R)$는 $C^{\mathrm{cell}}(X, A; R)$의 $m$차 이하만 남긴 것이고, $c_j$($\mathsf{e}_j \subseteq Y_m$)들은 $C(Y_m; R)$에 들므로 $T^*$는 $(Y_m, A)$에서도 정해진다. 이것을 $T_m^*$이라 하고, $T_m^*$이 모든 차수에서 동형사상을 유도함을 $m$에 대한 귀납으로 보인다. $m$이 충분히 크면 $Y_m = X$이다.

$m = -1$이면 $Y_{-1} = A$이고 양쪽이 모두 영복합체이다. $m \ge 0$이라 하자. $E$를 $m$차 가군이 $C^{\mathrm{cell}}_m(X, A; R)$이고 다른 차수에서 영가군인 사슬 복합체라 하면, 차수마다 분명한 짧은 완전열
$$
\begin{aligned}
0 &\to \operatorname{ModHom}_R(E, N) \\
&\to \operatorname{ModHom}_R( \\
&\qquad C^{\mathrm{cell}}(Y_m, A; R), N) \\
&\to \operatorname{ModHom}_R( \\
&\qquad C^{\mathrm{cell}}(Y_{m-1}, A; R), N) \\
&\to 0
\end{aligned}
$$
이 있다. 한편
$$
\begin{aligned}
0 &\to C^*(Y_m, Y_{m-1}; N) \\
&\to C^*(Y_m, A; N) \\
&\to C^*(Y_{m-1}, A; N) \to 0
\end{aligned}
$$
도 짧은 완전열이다(코호몰로지의 완전열과 절제의 (1)에 의해 코사슬을 $0$으로 넓힐 수 있으므로 오른쪽이 전사이다). $f \in C^m(Y_m, Y_{m-1}; N)$을 $[\mathsf{e}_j]$에서의 값이 $f(c_j)$인 준동형으로 보내는 것은 $\operatorname{ModHom}_R(E, N)$으로 가는 사슬 사상이다. $g \in C^{m-1}(Y_m, Y_{m-1}; N)$이면 $\partial c_j \in C_{m-1}(Y_{m-1}; R)$에서 $(d^{m-1}g)(c_j) = 0$이기 때문이다. 이것과 $T_m^*$, $T_{m-1}^*$은 두 짧은 완전열의 사상과 맞바뀐다. 첫째 사슬 사상은 (i)에 의해 모든 차수의 코호몰로지에 동형사상을 유도한다. $p \ne m$이면 양쪽이 영가군이고, $p = m$이면 $[c_j] = [\mathsf{e}_j]$이므로 이것은 $h$이다. $T_{m-1}^*$은 귀납 가정에 의해 그렇다. 긴 완전열의 자연성([[long-exact-homology-sequence|긴 완전열과 연결 준동형]]의 (5))과 다섯 보조정리의 (3)에 의해 $T_m^*$도 그렇다.

특히 $C^{\mathrm{cell}}(Y_{k-1}, A; R)$의 $k$차 가군이 영가군이므로 $H^k(Y_{k-1}, A; N)$은 영가군이고, 완전열
$$
\begin{aligned}
&H^k(X, Y_{k-1}; N) \to H^k(X, A; N) \\
&\quad \to H^k(Y_{k-1}, A; N)
\end{aligned}
$$
에 의해 $H^k(X, A; N)$의 모든 원소는 $C_k(Y_{k-1}; R)$에서 $0$인 코사이클 $f$의 류이다. 그런 $f$의 $Y_k$로의 제한은 $Z^k(Y_k, Y_{k-1}; N)$의 원소이고 $\bar f$는 그 류의 $h$에 의한 상이므로 잘 정해진다. $c' \in C_{k+1}(Y_{k+1}; R)$가 $(Y_{k+1}, Y_k)$의 상대 순환이면 $\bar f(d_{k+1}[c']) = f(\partial c') = 0$이므로 $\bar f$는 코사이클이다. $\bar f([\mathsf{e}_j]) = f(c_j)$이므로 $[\bar f]$는 $T^*$가 유도하는 동형사상에 의한 $[f]$의 상이다. 따라서 $[\bar f]$는 $[f]$에만 달려 있고 $\Theta^k$는 그 동형사상이다.

**(2)의 (iv), (v).** $a = [f]$이고 $f$가 (iii)과 같다고 하자. $\xi$가 $[c]$의 류이고 $c \in C_k(Y_k; R)$, $\partial c \in C_{k-1}(A; R)$이면([[cellular-homology|세포 호몰로지]]의 (2)) $\langle a, \Theta_k\xi \rangle = f(c) = \bar f([c])$이다. $b = [f']$이고 $f'$이 $C_k(Y'_{k-1}; R)$에서 $0$이면 $g(Y_{k-1}) \subseteq Y'_{k-1}$이므로 $g^\sharp f' = f' \circ g_\sharp$은 $C_k(Y_{k-1}; R)$에서 $0$이고, $\overline{g^\sharp f'}([c]) = f'(g_\sharp c) = \bar{f'}(g_*[c])$이다.

$c_k = 0$이면 $C^{\mathrm{cell}}_k(X, A; R)$가 영가군이므로 $H^k(X, A; N)$도 그렇다. $c_{k-1} = c_{k+1} = 0$이면 $d_k$와 $d_{k+1}$이 영 준동형이므로 $H_k$는 $C^{\mathrm{cell}}_k(X, A; R) \cong R^{c_k}$와, $H^k$는 $\operatorname{ModHom}_R(C^{\mathrm{cell}}_k(X, A; R), N) \cong N^{c_k}$과 동형이고(준동형의 가군의 (3)의 (ii)), (iv)에 의해 $h$는 이 동형으로 항등함수가 된다.

**(3).** (가)를 가정하자. $C = C^{\mathrm{cell}}(X, A; D)$의 가군에는 모두 기저가 있고, $H_q(X, A; D)$는 유한생성이다(세포 호몰로지의 (4)의 (ii)). $R = D$일 때의 $T$에 (1)의 (ii)를 쓰면 모든 $a \in H^p(X, A; N)$에서
$$
h_C(T^*a) = h(a) \circ \Theta_p
$$
이다. $T^*$와 $\Theta_p$는 동형사상이고 $h_C$는 전사이므로 $h$도 전사이며, $T^*$는 $\operatorname{Ker} h$를 $\operatorname{Ker} h_C$로 전단사로 보낸다. $\varepsilon$, $\varepsilon'$이 $H_{p-1}(X, A; D)$와 $H_{p-1}(C)$의 유한 자유 표시이면 $a \in \operatorname{Ker} h$에서
$$
\beta_{\varepsilon'}(T^*a) = (\Theta_{p-1})^*_{\varepsilon,\varepsilon'}\bigl(\beta_\varepsilon(a)\bigr)
$$
이고, $\beta_{\varepsilon'}$과 $(\Theta_{p-1})^*_{\varepsilon,\varepsilon'}$은 동형사상이므로(유한생성 가군의 Ext¹의 (2)의 (ii)) $\beta_\varepsilon$도 동형사상이다. $s$가 $h_C$의 단면이면 $\phi$를 $(T^*)^{-1}s(\phi \circ \Theta_p)$로 보내는 것은 $h$의 단면이다.

(나)를 가정하자. $X$가 유한 CW 복합체 $K$의 수축이고 $i : X \to K$가 포함함수, $r : K \to X$가 수축사상이면 $r \circ i$는 항등함수이므로 $r_* \circ i_*$와 $i^* \circ r^*$는 항등함수이다. $r_*$가 전사이므로 $H_q(X; D)$는 유한생성이다. $\phi \in \operatorname{ModHom}_D(H_p(X; D), N)$이고 $s$가 $K$의 $h$의 단면이면
$$
\begin{aligned}
&h\bigl(i^*s(\phi \circ r_*)\bigr) \\
&\quad = \phi \circ r_* \circ i_* = \phi
\end{aligned}
$$
이므로 $X$의 $h$는 전사이고 단면을 갖는다. $\varepsilon$, $\varepsilon'$이 $H_{p-1}(X; D)$와 $H_{p-1}(K; D)$의 유한 자유 표시이면 (1)의 (ii)에 의해 $\beta_\varepsilon \circ i^* = (i_*)^*_{\varepsilon',\varepsilon} \circ \beta_{\varepsilon'}$이고 $\beta_{\varepsilon'} \circ r^* = (r_*)^*_{\varepsilon,\varepsilon'} \circ \beta_\varepsilon$이다. $\beta_\varepsilon(a) = 0$이면 $\beta_{\varepsilon'}(r^*a) = 0$이므로 $r^*a = 0$이고 $a = i^*r^*a = 0$이다. $e \in \operatorname{Ext}_\varepsilon(N)$이면 $\beta_{\varepsilon'}(b) = (r_*)^*_{\varepsilon,\varepsilon'}(e)$인 $b$가 있고, 유한생성 가군의 Ext¹의 (2)의 (ii)에 의해 $\beta_\varepsilon(i^*b) = (r_* \circ i_*)^*_{\varepsilon,\varepsilon}(e) = e$이다. 곧 $\beta_\varepsilon$은 동형사상이다.

두 경우 모두 갈라지므로 마지막 식은 갈라지는 짧은 완전열의 (1)에서 나온다.

**(4).** $H_{p-1}$은 유한생성이다. 그 꼬임 부분가군을 $M_0$이라 하면 $H_{p-1}/M_0$은 자유 가군이다([[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 (2)).

(iii) $s\,M_0 = \{0\}$이면 $x$를 $sx$로 보내는 준동형 $H_{p-1} \to H_{p-1}$은 표준 준동형 $u_1 : H_{p-1} \to H_{p-1}/M_0$과 어떤 준동형 $u_2 : H_{p-1}/M_0 \to H_{p-1}$의 합성 $u_2 \circ u_1$이다. 자유 가군은 [[finitely-generated-projective-module|사영 가군]]이므로 $H_{p-1}/M_0$의 표시마다의 $\operatorname{Ext}$는 영가군이고(유한생성 가군의 Ext¹의 (6)), 같은 항목의 (2)의 (ii)에 의해 $\operatorname{Ext}_\varepsilon(N)$에서 $s$를 곱하는 준동형은 이 영가군을 거치므로 $0$이다. (3)에 의해 $s\operatorname{Ker} h = \{0\}$이다. $M_0$은 유한생성 가군의 부분가군이므로 유한생성이고(유클리드 정역 위 자유 가군의 부분가군의 (4)), 꼬임 부분가군의 (7)에 의해 $s\,M_0 = \{0\}$인 $s \ne 0$이 있다. $N$이 꼬임 없는 가군이라 하자. $a \in H^p(X, A; N)$이고 $ta = 0$, $t \ne 0$이면 모든 $\xi$에서 $t\langle a, \xi \rangle = 0$이므로 $\langle a, \xi \rangle = 0$이다. 곧 꼬임 원소는 $\operatorname{Ker} h$에 든다.

(i) $M_0 = \{0\}$이면 $s = 1$로 (iii)을 쓴다. $A = \emptyset$이면 $H_0(X; D)$는 집합 위의 자유 가군과 동형이므로([[singular-homology-and-path-components|경로 성분과 0차 특이 호몰로지]]의 (1)) 꼬임 없는 가군이고, $q < 0$이면 $H_q(X; D)$는 영가군이다. (ii) 체 위의 가군은 꼬임 없는 가군이므로(꼬임 부분가군의 (6)의 (iv)) (i)을 쓴다. 차원은 준동형의 가군의 (7)의 (i)에서 나온다.

**(5).** $G = H_p$라 하자. 꼬임 없는 유한생성 가군은 자유의 (3)에 의해 $G \cong G_{\mathrm{tor}} \oplus \mathbb{Z}^{b_p}$이다. $G_{\mathrm{tor}}$에서 $\mathbb{Z}$로 가는 준동형은 $0$뿐이므로(꼬임 부분가군의 (3)의 (i)) 준동형의 가군의 (3)과 (4)에 의해 $\operatorname{ModHom}_{\mathbb{Z}}(G, \mathbb{Z}) \cong \mathbb{Z}^{b_p}$이다. [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]와 유한생성 가군의 Ext¹의 (7)의 (iii)에 의해 $\operatorname{Ext}^1_{\mathbb{Z}}(H_{p-1}, \mathbb{Z}) \cong (H_{p-1})_{\mathrm{tor}}$이다. 이것은 유한 개의 원소로 생성되고 $0$이 아닌 정수 하나를 곱하면 모두 $0$이 되므로 유한군이다. 나머지는 (3)과 (4)의 (iii)이다.
:::

## 예시와 반례

:::example[실사영공간의 코호몰로지]
$n \ge 1$이고 $N$이 아벨군이라 합시다. [[homology-of-projective-spaces|실사영공간과 복소사영공간의 호몰로지]]의 (2)에 의해 $\mathbb{R}\mathrm{P}^n$의 세포는 $0 \le k \le n$마다 하나이고, $d_k$는 $k$가 짝수이면 $\pm 2$배, 홀수이면 $0$입니다. 세포 코사슬은 차수마다 $N$이고, $k - 1$차에서 $k$차로 가는 코경계 사상은 $k$가 짝수이면 $\pm 2$배, 홀수이면 $0$입니다. 그러므로 $H^p(\mathbb{R}\mathrm{P}^n; N)$은 다음과 동형입니다.

- $p = 0$이거나, $p = n$이고 $n$이 홀수이면 $N$
- $0 < p \le n$이고 $p$가 짝수이면 $N/2N$
- $0 < p < n$이고 $p$가 홀수이면 $\{y \in N : 2y = 0\}$

$N = \mathbb{Z}$이면 $0 < p \le n$인 짝수 차수에 $\mathbb{Z}_2$가 있습니다. 호몰로지에서 $\mathbb{Z}_2$가 있던 자리 $p - 1$보다 하나 위입니다. $N = \mathbb{Z}_2$이면 $0 \le p \le n$인 모든 $p$에서 $\mathbb{Z}_2$입니다.
:::

:::example[꼬임 성분을 손으로 읽기]
$m \ge 1$이고, $C_2 = \mathbb{Z}e$, $C_1 = \mathbb{Z}a$, $\partial e = ma$이며 나머지 $C_q$는 영가군인 사슬 복합체를 봅시다. $H_1(C) \cong \mathbb{Z}_m$이고 $H_2(C)$는 영가군입니다. $\pi(1) = [a]$인 표시
$$
\varepsilon :\ 0 \to \mathbb{Z} \xrightarrow{\ m\ } \mathbb{Z} \xrightarrow{\ \pi\ } H_1(C) \to 0
$$
에서 $v(1) = a$, $w(1) = e$가 올림입니다. $2$차 코사이클 $f$는 정수 $t = f(e)$로 정해지고 $Z_2(C) = \{0\}$이므로 $h_C[f] = 0$입니다. $\beta_\varepsilon[f]$는 $1$을 $t$로 보내는 준동형의 류, 곧 $\mathbb{Z}/m\mathbb{Z}$에서 $t$의 류입니다. $f$가 코경계인 것은 $a$에서의 값 $y$로 $t = my$가 될 때이므로 실제로 $H^2 \cong \mathbb{Z}/m\mathbb{Z}$입니다.
:::

:::example[복소사영공간의 코호몰로지]
실사영공간과 복소사영공간의 호몰로지의 (4)에 의해 $\mathbb{C}\mathrm{P}^n$의 세포는 $0 \le k \le n$마다 $2k$차원으로 하나입니다. 이웃한 차원에 세포가 없으므로 (2)의 (v)에 의해, 아무 가환환 $R$와 $R$-가군 $N$에서 $H^{2k}(\mathbb{C}\mathrm{P}^n; N) \cong N$($0 \le k \le n$)이고 나머지 차수에서는 영가군입니다. 이 동형은 류를 $[\mathsf{e}_{2k}]$가 나타내는 호몰로지류에서 평가한 값입니다. 예컨대 그 값이 $1$인 $H^{2k}(\mathbb{C}\mathrm{P}^n; \mathbb{Z})$의 원소가 정확히 하나 있고 기저를 이룹니다.
:::

:::counterexample[호몰로지가 영가군인 차수의 코호몰로지]
$H_p(X; \mathbb{Z})$가 영가군이라고 해서 $H^p(X; \mathbb{Z})$가 영가군인 것은 아닙니다. $H_2(\mathbb{R}\mathrm{P}^2; \mathbb{Z})$는 영가군이지만, $H_1(\mathbb{R}\mathrm{P}^2; \mathbb{Z}) \cong \mathbb{Z}_2$이므로 (5)에 의해 $H^2(\mathbb{R}\mathrm{P}^2; \mathbb{Z}) \cong \mathbb{Z}_2$입니다. $0$이 아닌 이 류는 어느 호몰로지류에서 평가해도 $0$입니다. $h$는 여기서 단사가 아닙니다.
:::

:::counterexample[자연스럽게 고른 단면]
유한 CW 복합체마다 $h$의 단면 $s_X$를 골라 모든 연속함수 $q : X \to Y$에서 $q^* \circ s_Y = s_X \circ (q_*)^*$가 되게 할 수는 없습니다. 여기서 $(q_*)^*$는 $\phi$를 $\phi \circ q_*$로 보냅니다.

$\mathbb{R}\mathrm{P}^2$의 $1$-뼈대를 점 $e_3$으로 보내고 $2$-세포의 특성 사상 $\Phi_2$에 대하여 $q \circ \Phi_2 = \psi_2$인 함수 $q : \mathbb{R}\mathrm{P}^2 \to \mathbb{S}^2$를 봅시다. $\psi_2$는 [[finite-cw-complex|유한 CW 복합체]]의 (7)의 (i)의 특성 사상이고 $\mathbb{S}^1$을 $e_3$으로 보내므로 $q$는 잘 정해지며, 그 항목의 (1)의 (ii)에 의해 연속입니다. $\mathbb{S}^2$에 세포가 둘인 구조를 주고 $2$-세포의 류를 $[\mathsf{e}']$이라 하면 $q_*[\mathsf{e}_2] = [\mathsf{e}']$입니다. $[\mathsf{e}']$에서의 값이 $1$인 세포 코사이클을 $q$로 당기면 $[\mathsf{e}_2]$에서의 값이 $1$입니다. $\mathbb{R}\mathrm{P}^2$의 $2$차 세포 코경계의 값은 모두 짝수이므로 (2)의 (iv)에 의해 $q^* : H^2(\mathbb{S}^2; \mathbb{Z}) \to H^2(\mathbb{R}\mathrm{P}^2; \mathbb{Z})$는 $0$이 아닙니다.

위와 같은 단면이 있다고 합시다. $H_2(\mathbb{R}\mathrm{P}^2; \mathbb{Z})$가 영가군이므로 $(q_*)^* = 0$이고 $q^* \circ s_{\mathbb{S}^2} = 0$입니다. 그런데 $H_1(\mathbb{S}^2; \mathbb{Z})$가 영가군이므로 $\mathbb{S}^2$의 $2$차 $h$는 동형사상이고 $s_{\mathbb{S}^2}$는 전사입니다. 그러면 $q^* = 0$이 되어 모순입니다.
:::

## 확인 질문

:::check[호몰로지에서 코호몰로지로]
유한 CW 복합체 $X$의 정수 계수 호몰로지가 $H_0 \cong \mathbb{Z}$, $H_1 \cong \mathbb{Z} \oplus \mathbb{Z}_6$, $H_3 \cong \mathbb{Z}$이고 나머지는 영가군이라 합시다. $H^p(X; \mathbb{Z})$는 무엇입니까?

---

(5)에서 자유 계수는 제자리에 남고 꼬임은 한 차수 올라갑니다. $H^0 \cong \mathbb{Z}$, $H^1 \cong \mathbb{Z}$, $H^2 \cong \mathbb{Z}_6$, $H^3 \cong \mathbb{Z}$이고 나머지는 영가군입니다.
:::

:::check[같은 공간을 법 2로]
앞 질문의 $X$에서 $H^p(X; \mathbb{Z}_2)$의 $\mathbb{Z}_2$ 위의 차원은 $p = 0, 1, 2, 3$에서 얼마입니까?

---

차례로 $1, 2, 1, 1$입니다. $D = \mathbb{Z}$, $N = \mathbb{Z}_2$로 (3)을 씁니다. $\operatorname{ModHom}_{\mathbb{Z}}(H_p, \mathbb{Z}_2)$는 $p = 0, 1, 2, 3$에서 원소가 $2, 4, 1, 2$개이고, $\operatorname{Ext}^1_{\mathbb{Z}}(H_{p-1}, \mathbb{Z}_2)$는 $p = 2$에서만 영가군이 아니며 $\mathbb{Z}_2/6\mathbb{Z}_2 \cong \mathbb{Z}_2$입니다([[first-ext-module|유한생성 가군의 Ext¹]]의 (7)의 (iii)). 원소의 개수는 $2, 4, 2, 2$이고, $\mathbb{Z}_2$ 위의 벡터공간의 차원은 원소의 개수로 정해집니다. 코사슬은 특이 단체에서의 값으로 정해지므로, 계수환을 $\mathbb{Z}$로 보든 $\mathbb{Z}_2$로 보든 $H^p(X; \mathbb{Z}_2)$는 같은 군입니다.
:::

:::check[점처럼 보이는 공간]
$X$가 유한 CW 복합체이고 $H_0(X; \mathbb{Z}) \cong \mathbb{Z}$이며 $p \ge 1$인 모든 $H_p(X; \mathbb{Z})$가 영가군이라 합시다. $p \ge 1$이고 아벨군 $N$이 영군이 아닐 때 $H^p(X; N)$이 영가군이 아닐 수 있습니까?

---

없습니다. $p \ge 1$이면 $H_{p-1}(X; \mathbb{Z})$는 $\mathbb{Z}$와 동형이거나 영가군이므로 꼬임 없는 가군입니다. (4)의 (i)에 의해 $h$는 동형사상이고, $H_p(X; \mathbb{Z})$가 영가군이므로 $\operatorname{ModHom}_{\mathbb{Z}}(H_p(X; \mathbb{Z}), N)$도 영가군입니다.
:::
