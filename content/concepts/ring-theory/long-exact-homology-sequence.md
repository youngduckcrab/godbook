---
title: 긴 완전열과 연결 준동형
title_en: Long Exact Homology Sequence and Connecting Homomorphism
aliases: [긴 완전열, 호몰로지의 긴 완전열, 연결 준동형, 지그재그 보조정리, long exact sequence, connecting homomorphism, zig-zag lemma]
kind: theorem
field: ring-theory
msc: ["18G35"]
level: undergrad
summary: "사슬 복합체의 짧은 완전열 0 → C → D → E → 0 에서, E 의 p-순환 z 를 D 로 끌어올려 경계를 취하고 C 로 돌려보내 얻는 류가 원상에 관계없이 하나로 정해져 연결 준동형 δ_p : H_p(E) → H_{p−1}(C) 가 된다. 그러면 ⋯ → H_p(C) → H_p(D) → H_p(E) → H_{p−1}(C) → ⋯ 이 모든 자리에서 완전하고, δ_p 는 짧은 완전열의 사상과 바꿔 쓸 수 있다. 호몰로지가 영가군인 자리에서 동형을 얻는 따름도 정리한다."
requires: [function, injective-surjective-bijective, module, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, chain-complex, chain-map-and-induced-map, exact-sequence-of-modules, short-exact-sequence-of-chain-complexes]
sources:
  - ref: stacks-project-homology
    loc: "Complexes 절(Section 010V), Lemma 0111, homology.tex:2967–3008; Abelian categories 절(Section 00ZX), Lemma 010H, 1011–1127; Lemma 08N7, 1129–1177"
    checked: original
    note: "출처 Lemma 0111 은 아벨 범주의 사슬 복합체의 짧은 완전열 0 → A → B → C → 0 에 대하여 호몰로지의 긴 완전열이 있다고 진술하고(2967–2990), 증명은 생략하며 사상들이 뱀 보조정리(Lemma 010H)를 A_i/Im(d_{A,i+1}) → Ker(d_{A,i−1}) 꼴의 그림에 쓴 것에서 온다고만 적는다(2992–3008). Lemma 010H(뱀 보조정리)는 증명을 적고(1011–1127), Lemma 08N7 은 뱀 보조정리가 그림의 사상과 바꿔 쓸 수 있다고 진술한다(1129–1177). 이 항목은 뱀 보조정리를 거치지 않고 연결 준동형을 사슬 복합체에서 바로 정의하며, (5)의 자연성이 Lemma 08N7 에 해당하는 사실이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.2.1 절, Theorem 4.2.2, p. 71"
    checked: original
    note: "출처 Theorem 4.2.2('Zig-zag Lemma')는 사슬 복합체의 짧은 완전열에서 호몰로지의 긴 완전열이 있다고 진술하고, 연결 사상을 ∂_* 로 쓴다. 증명은 Munkres 를 가리키며 다섯 단계(∂_* 의 정의, 잘 정의된 준동형임, H_p(D), H_p(E), H_{p−1}(C) 에서의 완전성)를 나열하고 첫 단계만 쓴다. 첫 단계는 순환 e_p 의 원상 d_p 를 '고르고'(choose) ∂_D(d_p) 가 ker ψ 에 들어 있으므로 φ(c_{p−1}) = ∂_D(d_p) 인 c_{p−1} 이 하나뿐이며 순환이라는 것을 보인다. 이 항목의 (1)의 (i)과 같은 계산이다. 이 항목은 원상을 고르지 않고 '원상 아무것이나에 대해 같은 류'라는 것((1)의 (ii))으로 δ_p 를 정의하며, 나머지 네 단계의 증명을 (1)–(4)에 쓴다."
  - ref: robins-algebraic-topology
    loc: "Homological algebra 소절, arxiv_version.tex:522–527"
    checked: original
    note: "출처는 지그재그 보조정리(zig-zag lemma)가 사슬 복합체의 짧은 완전열의 호몰로지를 긴 완전열로 잇는다고 설명하고, 연결 사상을 Δ 로 쓰며, 그것이 C_k 의 순환을 g_k, 경계 ∂_B, f_{k−1} 을 거쳐 A_{k−1} 의 순환으로 보낸다고 적는다. 자세한 것은 Hatcher 를 가리킨다(522–527)."
proof: full
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 연결 준동형의 정의와 완전성 증명 통독, 출처 쪽수 대조"
updated: 2026-12-17
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. 사슬 복합체, $\partial^C_p$, $Z_p(C)$, $B_p(C)$, $H_p(C)$, 호몰로지류는 [[chain-complex|R-가군의 사슬 복합체와 그 호몰로지]]의 것이고, 사슬 사상과 유도 사상 $H_p(f)$는 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것이며, 완전하다는 것은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것, 사슬 복합체의 짧은 완전열은 [[short-exact-sequence-of-chain-complexes|사슬 복합체의 짧은 완전열]]의 것이다. 아래에서
$$
0 \to C \xrightarrow{\ f\ } D \xrightarrow{\ g\ } E \to 0
$$
은 사슬 복합체의 짧은 완전열이고 $p$는 정수이다.

**연결 쌍.** $z \in Z_p(E)$라 하자. $d \in D_p$와 $c \in C_{p-1}$의 순서쌍 $(d, c)$로서 $g_p(d) = z$이고 $f_{p-1}(c) = \partial^D_p(d)$인 것을 $z$의 **연결 쌍**이라 한다.

1. (연결 준동형)
   - (i) $z \in Z_p(E)$이면 $g_p(d) = z$인 $d \in D_p$가 있고, 그런 $d$마다 $f_{p-1}(c) = \partial^D_p(d)$인 $c \in C_{p-1}$가 정확히 하나 있으며, 그 $c$는 $Z_{p-1}(C)$의 원소이다. 특히 $z$의 연결 쌍이 있고, 연결 쌍 $(d, c)$에서 $c \in Z_{p-1}(C)$이다.
   - (ii) $z, z' \in Z_p(E)$가 $z + B_p(E) = z' + B_p(E)$를 만족하고 $(d, c)$가 $z$의, $(d', c')$이 $z'$의 연결 쌍이면 $c + B_{p-1}(C) = c' + B_{p-1}(C)$이다.
   - (iii) 따라서 함수 $\delta_p : H_p(E) \to H_{p-1}(C)$로서, 모든 $z \in Z_p(E)$와 $z$의 모든 연결 쌍 $(d, c)$에서
     $$
     \begin{aligned}
     &\delta_p\bigl(z + B_p(E)\bigr) \\
     &\quad = c + B_{p-1}(C)
     \end{aligned}
     $$
     인 것이 정확히 하나 있다. $\delta_p$는 $R$-준동형이다. 이것을 이 짧은 완전열의 $p$번째 **연결 준동형**(connecting homomorphism)이라 한다. 짧은 완전열을 여럿 다룰 때는 $\delta'_p$처럼 표시를 붙인다.
2. ($H_p(D)$에서 완전하다) $H_p(C) \xrightarrow{H_p(f)} H_p(D) \xrightarrow{H_p(g)} H_p(E)$는 $H_p(D)$에서 완전하다.
3. ($H_p(E)$에서 완전하다) $H_p(D) \xrightarrow{H_p(g)} H_p(E) \xrightarrow{\delta_p} H_{p-1}(C)$는 $H_p(E)$에서 완전하다.
4. ($H_{p-1}(C)$에서 완전하다) $H_p(E) \xrightarrow{\delta_p} H_{p-1}(C) \xrightarrow{H_{p-1}(f)} H_{p-1}(D)$는 $H_{p-1}(C)$에서 완전하다.

   (2)–(4)를 모든 정수 $p$에서 모은 것을 **호몰로지의 긴 완전열**이라 하고
   $$
   \begin{gathered}
   \cdots \to H_p(C) \xrightarrow{H_p(f)} H_p(D) \\
   \xrightarrow{H_p(g)} H_p(E) \xrightarrow{\ \delta_p\ } H_{p-1}(C) \\
   \xrightarrow{H_{p-1}(f)} H_{p-1}(D) \to \cdots
   \end{gathered}
   $$
   로 그린다. 이 그림에서 이웃한 유한 개를 잘라 낸 열은 모두 완전열이다.
5. (자연성) $0 \to C' \xrightarrow{f'} D' \xrightarrow{g'} E' \to 0$도 사슬 복합체의 짧은 완전열이고 그 연결 준동형이 $\delta'_p$이며, $\alpha : C \to C'$, $\beta : D \to D'$, $\gamma : E \to E'$이 $\beta \circ f = f' \circ \alpha$, $\gamma \circ g = g' \circ \beta$인 사슬 사상이면
   $$
   H_{p-1}(\alpha) \circ \delta_p = \delta'_p \circ H_p(\gamma)
   $$
   이다.
6. (영가군인 자리에서의 동형)
   - (i) $H_p(D)$와 $H_{p-1}(D)$가 영가군이면 $\delta_p$는 동형사상이다.
   - (ii) $H_p(C)$와 $H_{p-1}(C)$가 영가군이면 $H_p(g)$는 동형사상이다.
   - (iii) $H_{p+1}(E)$와 $H_p(E)$가 영가군이면 $H_p(f)$는 동형사상이다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. Chain complexes, $\partial^C_p$, $Z_p(C)$, $B_p(C)$, $H_p(C)$ and homology classes are those of the entry on chain complexes; chain maps and induced maps $H_p(f)$ are those of the entry on chain maps and induced maps; exactness is that of the entry on exact sequences of modules, and short exact sequences of chain complexes are those of the entry of that name. Below,
$$
0 \to C \xrightarrow{\ f\ } D \xrightarrow{\ g\ } E \to 0
$$
is a short exact sequence of chain complexes and $p$ is an integer.

**Connecting pairs.** Let $z \in Z_p(E)$. An ordered pair $(d, c)$ of $d \in D_p$ and $c \in C_{p-1}$ with $g_p(d) = z$ and $f_{p-1}(c) = \partial^D_p(d)$ is called a **connecting pair** of $z$.

1. (The connecting homomorphism)
   - (i) If $z \in Z_p(E)$, there is $d \in D_p$ with $g_p(d) = z$; for each such $d$ there is exactly one $c \in C_{p-1}$ with $f_{p-1}(c) = \partial^D_p(d)$, and this $c$ lies in $Z_{p-1}(C)$. In particular $z$ has a connecting pair, and for a connecting pair $(d, c)$ we have $c \in Z_{p-1}(C)$.
   - (ii) If $z, z' \in Z_p(E)$ satisfy $z + B_p(E) = z' + B_p(E)$, and $(d, c)$ is a connecting pair of $z$ and $(d', c')$ one of $z'$, then $c + B_{p-1}(C) = c' + B_{p-1}(C)$.
   - (iii) Hence there is exactly one function $\delta_p : H_p(E) \to H_{p-1}(C)$ such that for every $z \in Z_p(E)$ and every connecting pair $(d, c)$ of $z$
     $$
     \begin{aligned}
     &\delta_p\bigl(z + B_p(E)\bigr) \\
     &\quad = c + B_{p-1}(C)
     \end{aligned}.
     $$
     $\delta_p$ is an $R$-homomorphism, called the $p$-th **connecting homomorphism** of this short exact sequence. When several short exact sequences are in play we mark it, as in $\delta'_p$.
2. (Exactness at $H_p(D)$) $H_p(C) \xrightarrow{H_p(f)} H_p(D) \xrightarrow{H_p(g)} H_p(E)$ is exact at $H_p(D)$.
3. (Exactness at $H_p(E)$) $H_p(D) \xrightarrow{H_p(g)} H_p(E) \xrightarrow{\delta_p} H_{p-1}(C)$ is exact at $H_p(E)$.
4. (Exactness at $H_{p-1}(C)$) $H_p(E) \xrightarrow{\delta_p} H_{p-1}(C) \xrightarrow{H_{p-1}(f)} H_{p-1}(D)$ is exact at $H_{p-1}(C)$.

   Collecting (2)–(4) over all integers $p$ gives the **long exact homology sequence**, drawn as
   $$
   \begin{gathered}
   \cdots \to H_p(C) \xrightarrow{H_p(f)} H_p(D) \\
   \xrightarrow{H_p(g)} H_p(E) \xrightarrow{\ \delta_p\ } H_{p-1}(C) \\
   \xrightarrow{H_{p-1}(f)} H_{p-1}(D) \to \cdots
   \end{gathered}
   $$
   Every finite run of consecutive terms of this picture is an exact sequence.
5. (Naturality) If $0 \to C' \xrightarrow{f'} D' \xrightarrow{g'} E' \to 0$ is also a short exact sequence of chain complexes with connecting homomorphisms $\delta'_p$, and $\alpha : C \to C'$, $\beta : D \to D'$, $\gamma : E \to E'$ are chain maps with $\beta \circ f = f' \circ \alpha$ and $\gamma \circ g = g' \circ \beta$, then
   $$
   H_{p-1}(\alpha) \circ \delta_p = \delta'_p \circ H_p(\gamma).
   $$
6. (Isomorphisms where homology vanishes)
   - (i) If $H_p(D)$ and $H_{p-1}(D)$ are zero modules, then $\delta_p$ is an isomorphism.
   - (ii) If $H_p(C)$ and $H_{p-1}(C)$ are zero modules, then $H_p(g)$ is an isomorphism.
   - (iii) If $H_{p+1}(E)$ and $H_p(E)$ are zero modules, then $H_p(f)$ is an isomorphism.
:::

## 직관

$E$의 순환 $z$를 $D$로 끌어올리면($g_p$가 전사이므로 끌어올릴 수 있습니다) 그 원상 $d$는 순환이 아닐 수 있습니다. 그러나 $d$의 경계 $\partial^D_p(d)$는 $g$로 보내면 $\partial^E_p(z) = 0$이 되므로, 짧은 완전열에서 $C$로부터 온 것입니다. 이렇게 "끌어올리고, 경계를 취하고, $C$로 돌려보내는" 지그재그가 $\delta_p$입니다.

원상 $d$는 하나로 정해지지 않습니다. 이 항목은 원상 하나를 고르는 대신, 어느 원상에서 시작해도(그리고 $z$를 같은 호몰로지류의 다른 순환으로 바꾸어도) 끝에서 얻는 호몰로지류가 같다는 것((1)의 (ii))을 먼저 보이고, 그 공통의 값으로 $\delta_p$를 정합니다.

긴 완전열은 세 사슬 복합체의 호몰로지를 서로 묶습니다. 특히 셋 가운데 하나의 호몰로지가 두 자리 연속으로 사라지면 나머지 둘 사이에 동형이 생깁니다(6). 다만 $f$, $g$가 경계 사상과 바꿔 쓸 수 있어야(사슬 사상이어야) 합니다(아래 반례).

## 증명

:::idea
모든 단계가 같은 방식이다. 원소를 짧은 완전열의 한 칸에서 옆 칸으로 옮길 때 $g$가 전사라는 것, $\operatorname{Ran} f = \operatorname{Ker} g$라는 것, $f$가 단사라는 것을 쓰고, 칸을 아래로 내릴 때 $f$, $g$가 사슬 사상이라는 것($\partial \circ f = f \circ \partial$, $\partial \circ g = g \circ \partial$)과 $\partial \circ \partial = 0$을 쓴다. 고르는 곳은 없다. "있다"에서 원소를 하나 이름 붙여 쓰는 것은 그 원소에 관한 결론을 보이려는 것이고, 정의에 들어가는 원소는 (1)의 (ii)로 어느 것이든 같은 값을 준다.
:::

:::hint
(1)의 (ii): $z - z' = \partial^E_{p+1}(e)$이면 $e$의 원상 $\tilde d \in D_{p+1}$를 잡고, $d - d' - \partial^D_{p+1}(\tilde d)$가 $\operatorname{Ker} g_p = \operatorname{Ran} f_p$에 든다는 것을 보인다. 그 원상에 $\partial^C_p$를 쓰면 $c - c'$이 된다.
:::

:::proof
아래에서 [[short-exact-sequence-of-chain-complexes|사슬 복합체의 짧은 완전열]]의 (1)에 의해 모든 $q$에서 $f_q$는 단사, $g_q$는 전사이고 $\operatorname{Ran} f_q = \operatorname{Ker} g_q$이며, 사슬 사상이므로 $\partial^D_q \circ f_q = f_{q-1} \circ \partial^C_q$, $\partial^E_q \circ g_q = g_{q-1} \circ \partial^D_q$이다. 같은 호몰로지류의 판정과 호몰로지류의 덧셈·스칼라배는 [[chain-complex|사슬 복합체]]의 (2)를 쓴다.

**1의 증명.** (i) $g_p$가 전사이므로 $g_p(d) = z$인 $d$가 있다. 그런 $d$에서
$$
\begin{aligned}
&g_{p-1}\bigl(\partial^D_p(d)\bigr) \\
&\quad = \partial^E_p\bigl(g_p(d)\bigr) = \partial^E_p(z) = 0
\end{aligned}
$$
이므로 $\partial^D_p(d) \in \operatorname{Ker} g_{p-1} = \operatorname{Ran} f_{p-1}$이고, $f_{p-1}(c) = \partial^D_p(d)$인 $c$가 있다. $f_{p-1}$이 단사이므로 그런 $c$는 하나뿐이다. 또
$$
\begin{aligned}
&f_{p-2}\bigl(\partial^C_{p-1}(c)\bigr) \\
&\quad = \partial^D_{p-1}\bigl(f_{p-1}(c)\bigr) \\
&\quad = \partial^D_{p-1}\bigl(\partial^D_p(d)\bigr) = 0
\end{aligned}
$$
이고 $f_{p-2}$가 단사이므로 $\partial^C_{p-1}(c) = 0$, 곧 $c \in Z_{p-1}(C)$이다.

(ii) $z - z' \in B_p(E)$이므로 $z - z' = \partial^E_{p+1}(e)$인 $e \in E_{p+1}$가 있고, $g_{p+1}$이 전사이므로 $g_{p+1}(\tilde d) = e$인 $\tilde d \in D_{p+1}$가 있다. $y = d - d' - \partial^D_{p+1}(\tilde d)$라 하면
$$
\begin{aligned}
&g_p(y) \\
&\quad = z - z' - \partial^E_{p+1}\bigl(g_{p+1}(\tilde d)\bigr) \\
&\quad = z - z' - \partial^E_{p+1}(e) = 0
\end{aligned}
$$
이므로 $y \in \operatorname{Ker} g_p = \operatorname{Ran} f_p$이고, $f_p(\tilde c) = y$인 $\tilde c \in C_p$가 있다. 그러면 $\partial^D_p \circ \partial^D_{p+1}$이 영 준동형이므로
$$
\begin{aligned}
&f_{p-1}\bigl(\partial^C_p(\tilde c)\bigr) \\
&\quad = \partial^D_p\bigl(f_p(\tilde c)\bigr) = \partial^D_p(y) \\
&\quad = \partial^D_p(d) - \partial^D_p(d') \\
&\quad = f_{p-1}(c) - f_{p-1}(c') \\
&\quad = f_{p-1}(c - c')
\end{aligned}
$$
이고, $f_{p-1}$이 단사이므로 $c - c' = \partial^C_p(\tilde c)$이다. 따라서 $c + B_{p-1}(C) = c' + B_{p-1}(C)$이다.

(iii) $z \in Z_p(E)$이고 $(d, c)$가 $z$의 연결 쌍일 때의 순서쌍 $\bigl(z + B_p(E), c + B_{p-1}(C)\bigr)$ 전체로 이루어진 $H_p(E) \times H_{p-1}(C)$의 부분집합을 $\delta_p$라 하자((i)에 의해 $c \in Z_{p-1}(C)$이므로 두 번째 성분은 $H_{p-1}(C)$의 원소이다). $H_p(E)$의 원소는 모두 $z + B_p(E)$ 꼴이고([[chain-complex|사슬 복합체]]의 (1)), (i)에 의해 $z$의 연결 쌍이 있으므로, $H_p(E)$의 모든 원소는 첫 성분으로 나타난다. 첫 성분이 같은 두 원소 $(z + B_p(E), c + B_{p-1}(C))$, $(z' + B_p(E), c' + B_{p-1}(C))$는 (ii)에 의해 두 번째 성분도 같다. 따라서 $\delta_p$는 함수이고 요구한 등식을 만족한다. 그런 함수는 모든 $z + B_p(E)$에서의 값이 정해지므로 하나뿐이다.

준동형임을 보이자. $z, z' \in Z_p(E)$, $r \in R$이고 $(d, c)$, $(d', c')$이 각각 $z$, $z'$의 연결 쌍이면, $g_p$, $f_{p-1}$, $\partial^D_p$가 $R$-준동형이므로 $g_p(rd + d') = rz + z'$, $f_{p-1}(rc + c') = \partial^D_p(rd + d')$이다. 곧 $(rd + d', rc + c')$은 $rz + z'$의 연결 쌍이고
$$
\begin{aligned}
&\delta_p\bigl(r(z + B_p(E)) + (z' + B_p(E))\bigr) \\
&\quad = \delta_p\bigl((rz + z') + B_p(E)\bigr) \\
&\quad = (rc + c') + B_{p-1}(C) \\
&\quad = r\,\delta_p\bigl(z + B_p(E)\bigr) \\
&\qquad + \delta_p\bigl(z' + B_p(E)\bigr)
\end{aligned}
$$
이다. [[module-homomorphism|가군 준동형]]의 (2)에 의해 $\delta_p$는 $R$-준동형이다.

**2의 증명.** [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (3)과 짧은 완전열의 (1)에 의해 $H_p(g) \circ H_p(f) = H_p(g \circ f)$이고 $g \circ f$는 영 사슬 사상이므로, 같은 항목의 (4)의 (ii)에 의해 이것은 영 준동형이다. [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 (2)에 의해 $\operatorname{Ran} H_p(f) \subseteq \operatorname{Ker} H_p(g)$이다.

거꾸로 $y \in Z_p(D)$이고 $H_p(g)(y + B_p(D)) = g_p(y) + B_p(E)$가 영원이라 하자. 그러면 $g_p(y) = \partial^E_{p+1}(e)$인 $e \in E_{p+1}$가 있고, $g_{p+1}(d') = e$인 $d' \in D_{p+1}$가 있다. $g_p\bigl(y - \partial^D_{p+1}(d')\bigr) = g_p(y) - \partial^E_{p+1}(e) = 0$이므로 $y - \partial^D_{p+1}(d') = f_p(c)$인 $c \in C_p$가 있다. $f_{p-1}(\partial^C_p(c)) = \partial^D_p(f_p(c)) = \partial^D_p(y) - \partial^D_p(\partial^D_{p+1}(d')) = 0$이고 $f_{p-1}$이 단사이므로 $c \in Z_p(C)$이다. 그러면
$$
\begin{aligned}
&H_p(f)\bigl(c + B_p(C)\bigr) \\
&\quad = f_p(c) + B_p(D) = y + B_p(D)
\end{aligned}
$$
이다($f_p(c) - y = -\partial^D_{p+1}(d') \in B_p(D)$). 따라서 $\operatorname{Ker} H_p(g) \subseteq \operatorname{Ran} H_p(f)$이다.

**3의 증명.** $y \in Z_p(D)$이고 $z = g_p(y)$라 하자. $\partial^D_p(y) = 0 = f_{p-1}(0)$이므로 $(y, 0)$은 $z$의 연결 쌍이고, $\delta_p(H_p(g)(y + B_p(D))) = \delta_p(z + B_p(E)) = 0 + B_{p-1}(C)$는 영원이다. 따라서 $\operatorname{Ran} H_p(g) \subseteq \operatorname{Ker} \delta_p$이다.

거꾸로 $z \in Z_p(E)$이고 $\delta_p(z + B_p(E))$가 영원이라 하자. $z$의 연결 쌍 $(d, c)$를 잡으면 $c + B_{p-1}(C)$가 영원이므로 $c = \partial^C_p(c')$인 $c' \in C_p$가 있다. $y = d - f_p(c')$라 하면
$$
\begin{aligned}
&\partial^D_p(y) \\
&\quad = \partial^D_p(d) - f_{p-1}\bigl(\partial^C_p(c')\bigr) \\
&\quad = f_{p-1}(c) - f_{p-1}(c) = 0
\end{aligned}
$$
이므로 $y \in Z_p(D)$이고, $g_p \circ f_p$가 영 준동형이므로 $g_p(y) = g_p(d) = z$이다. 따라서 $z + B_p(E) = H_p(g)(y + B_p(D))$이고 $\operatorname{Ker} \delta_p \subseteq \operatorname{Ran} H_p(g)$이다.

**4의 증명.** $z \in Z_p(E)$의 연결 쌍 $(d, c)$에서 $f_{p-1}(c) = \partial^D_p(d) \in B_{p-1}(D)$이므로 $H_{p-1}(f)(\delta_p(z + B_p(E))) = f_{p-1}(c) + B_{p-1}(D)$는 영원이다. 따라서 $\operatorname{Ran} \delta_p \subseteq \operatorname{Ker} H_{p-1}(f)$이다.

거꾸로 $c \in Z_{p-1}(C)$이고 $f_{p-1}(c) + B_{p-1}(D)$가 영원이라 하자. 그러면 $f_{p-1}(c) = \partial^D_p(d)$인 $d \in D_p$가 있다. $z = g_p(d)$라 하면
$$
\begin{aligned}
&\partial^E_p(z) \\
&\quad = g_{p-1}\bigl(\partial^D_p(d)\bigr) \\
&\quad = g_{p-1}\bigl(f_{p-1}(c)\bigr) = 0
\end{aligned}
$$
이므로 $z \in Z_p(E)$이고, $(d, c)$는 $z$의 연결 쌍이다. 따라서 $c + B_{p-1}(C) = \delta_p(z + B_p(E))$이고 $\operatorname{Ker} H_{p-1}(f) \subseteq \operatorname{Ran} \delta_p$이다.

긴 완전열의 그림에서 이웃한 유한 개를 잘라 낸 열의 안쪽 자리는 모두 (2), (3), (4) 가운데 하나의 꼴이므로 그 열은 완전열이다.

**5의 증명.** $z \in Z_p(E)$이고 $(d, c)$가 $z$의 연결 쌍이라 하자. [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (1)에 의해 $\gamma_p(z) \in Z_p(E')$이고, 가정에 의해
$$
\begin{aligned}
&g'_p\bigl(\beta_p(d)\bigr) = \gamma_p\bigl(g_p(d)\bigr) = \gamma_p(z), \\
&f'_{p-1}\bigl(\alpha_{p-1}(c)\bigr) \\
&\quad = \beta_{p-1}\bigl(f_{p-1}(c)\bigr) = \beta_{p-1}\bigl(\partial^D_p(d)\bigr) \\
&\quad = \partial^{D'}_p\bigl(\beta_p(d)\bigr)
\end{aligned}
$$
이다. 곧 $(\beta_p(d), \alpha_{p-1}(c))$는 $\gamma_p(z)$의 연결 쌍이다. 따라서
$$
\begin{aligned}
&\delta'_p\bigl(H_p(\gamma)(z + B_p(E))\bigr) \\
&\quad = \delta'_p\bigl(\gamma_p(z) + B_p(E')\bigr) \\
&\quad = \alpha_{p-1}(c) + B_{p-1}(C') \\
&\quad = H_{p-1}(\alpha)\bigl(c + B_{p-1}(C)\bigr) \\
&\quad = H_{p-1}(\alpha)\bigl(\delta_p(z + B_p(E))\bigr)
\end{aligned}
$$
이다. $H_p(E)$의 원소는 모두 $z + B_p(E)$ 꼴이므로 두 함수는 같다.

**6의 증명.** 영가군에서 나가는 준동형은 영 준동형이므로 그 상은 영원만으로 이루어지고, 영가군으로 가는 준동형은 모든 값이 영원이므로 그 핵은 정의역 전체이다([[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 (1)의 첫 문장). 또 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 핵이 영원만으로 이루어지면 단사, 상이 공역 전체이면 전사이다.

(i) (3)에 의해 $\operatorname{Ker} \delta_p = \operatorname{Ran} H_p(g)$이고 $H_p(D)$가 영가군이므로 이것은 영원만으로 이루어진다. (4)에 의해 $\operatorname{Ran} \delta_p = \operatorname{Ker} H_{p-1}(f)$이고 $H_{p-1}(D)$가 영가군이므로 이것은 $H_{p-1}(C)$ 전체이다.

(ii) (2)에 의해 $\operatorname{Ker} H_p(g) = \operatorname{Ran} H_p(f)$이고 $H_p(C)$가 영가군이므로 영원만으로 이루어진다. (3)에 의해 $\operatorname{Ran} H_p(g) = \operatorname{Ker} \delta_p$이고 $\delta_p$의 공역 $H_{p-1}(C)$가 영가군이므로 이것은 $H_p(E)$ 전체이다.

(iii) (4)를 $p + 1$에 쓰면 $\operatorname{Ker} H_p(f) = \operatorname{Ran} \delta_{p+1}$이고 $H_{p+1}(E)$가 영가군이므로 영원만으로 이루어진다. (2)에 의해 $\operatorname{Ran} H_p(f) = \operatorname{Ker} H_p(g)$이고 $H_p(E)$가 영가군이므로 이것은 $H_p(D)$ 전체이다.

세 경우 모두 그 준동형은 전단사이므로 동형사상이다.
:::

## 예시와 반례

:::example[$H_1(g)$가 전사가 아니고 $\delta_1$이 영 준동형이 아닌 짧은 완전열]
$R = \mathbb{Z}$이고, [[chain-complex|사슬 복합체]]의 (4)로 다음 세 사슬 복합체를 만들자.

- $C$: $C_1 = C_0 = \mathbb{Z}$, $\partial^C_1(a) = 2a$.
- $D$: $D_1 = \mathbb{Z}^2$, $D_0 = \mathbb{Z}$, $\partial^D_1(x, y) = 2x + y$.
- $E$: $E_1 = \mathbb{Z}$이고 다른 자리는 영가군.

$f_1(a) = (a, 0)$, $f_0 = i_{\mathbb{Z}}$, $g_1(x, y) = y$, $g_0$은 영 준동형으로 두면 $\partial^D_1(f_1(a)) = 2a = f_0(\partial^C_1(a))$이고 $\partial^E_1 \circ g_1$과 $g_0 \circ \partial^D_1$은 둘 다 영 준동형이므로 $f$, $g$는 사슬 사상이다. 차원 $1$에서 $f_1$은 단사, $g_1$은 전사이고 $\operatorname{Ker} g_1 = \{(x, 0)\} = \operatorname{Ran} f_1$이며, 차원 $0$에서 $f_0$은 동형사상이고 $E_0$은 영가군이므로, 사슬 복합체의 짧은 완전열이다.

호몰로지는 $H_1(C) = \operatorname{Ker} \partial^C_1$이 영가군, $H_0(C) = \mathbb{Z}/2\mathbb{Z}$, $Z_1(D) = \{(x, -2x) : x \in \mathbb{Z}\}$, $H_0(D) = \mathbb{Z}/\operatorname{Ran} \partial^D_1$은 $\partial^D_1(0, 1) = 1$에서 영가군, $H_1(E)$는 $E_1 = \mathbb{Z}$와 동형이다. $H_1(g)$는 $(x, -2x) + B_1(D)$를 $-2x + B_1(E)$로 보내므로 그 상은 짝수의 호몰로지류뿐이다. $n \in Z_1(E) = \mathbb{Z}$의 연결 쌍은 $((0, n), n)$이다($g_1(0, n) = n$, $\partial^D_1(0, n) = n = f_0(n)$). 따라서
$$
\delta_1\bigl(n + B_1(E)\bigr) = n + 2\mathbb{Z}
$$
이고, 핵은 짝수의 호몰로지류로 $H_1(g)$의 상과 같으며((3)), $\delta_1$은 전사로서 $H_0(D)$가 영가군인 것과 맞는다((4)).
:::

:::counterexample[차원마다 동형이지만 경계 사상과 바꿔 쓸 수 없는 열]
$R = \mathbb{Z}$이고 $C$를 모든 $C_p$가 영가군인 사슬 복합체, $D$를 [[chain-complex|사슬 복합체]]의 (4)로 만든 $\mathbb{Z} \xrightarrow{\ \times 2\ } \mathbb{Z}$(차원 $1$, $0$), $E$를 $\mathbb{Z} \xrightarrow{\ i_{\mathbb{Z}}\ } \mathbb{Z}$(차원 $1$, $0$)라 하자. $g_1 = g_0 = i_{\mathbb{Z}}$로 두면 모든 $p$에서 $0 \to C_p \to D_p \xrightarrow{g_p} E_p \to 0$은 짧은 완전열이다. 그러나 $\partial^E_1(g_1(1)) = 1 \ne 2 = g_0(\partial^D_1(1))$이므로 $g$는 사슬 사상이 아니다.

이때 (6)의 (ii)의 결론은 성립하지 않는다. $H_0(C)$와 $H_{-1}(C)$는 영가군이지만, $H_0(D) = \mathbb{Z}/2\mathbb{Z}$는 영가군이 아니고 $\partial^E_1$이 전사이므로 $H_0(E)$는 영가군이라, 두 가군은 동형이 아니다. 이 정리에는 $f$, $g$가 사슬 사상이라는 가정이 필요하다.
:::

## 확인 질문

:::check[직합이 만드는 짧은 완전열 $0 \to C \to C \oplus E \to E \to 0$에서 $\delta_p$는 무엇인가?]
[[short-exact-sequence-of-chain-complexes|사슬 복합체의 짧은 완전열]]의 (3)의 짧은 완전열이다. $\delta_p$는 영 준동형이다. $z \in Z_p(E)$이면 $d = (0, z)$에서 $\operatorname{pr}_p(d) = z$이고 $\partial_p(d) = (0, \partial^E_p(z)) = (0, 0) = \iota_{p-1}(0)$이므로 $(d, 0)$이 $z$의 연결 쌍이다. 따라서 $\delta_p(z + B_p(E)) = 0 + B_{p-1}(C)$이다.
:::

:::check[$D$의 호몰로지가 모두 영가군이면 $H_p(E)$와 $H_{p-1}(C)$는 어떤 관계인가?]
모든 정수 $p$에서 동형이다. (6)의 (i)에 의해 $\delta_p : H_p(E) \to H_{p-1}(C)$가 동형사상이다.
:::
