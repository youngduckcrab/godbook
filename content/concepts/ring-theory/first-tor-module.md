---
title: 첫째 꼬임곱 Tor₁
title_en: The First Torsion Product Tor₁
aliases: [꼬임곱, 첫째 Tor 가군, Tor, Tor 가군, 평탄 표시, Tor₁의 대칭성, first Tor module, torsion product, Tor functor, symmetry of Tor]
kind: theorem
field: ring-theory
msc: ["13D07", "13C11"]
level: undergrad
summary: "가군 M 을 평탄 가군 F 의 몫으로 적고 핵 K 에 N 을 텐서곱하면 K ⊗ N → F ⊗ N 의 핵이 생긴다. 이 핵이 M 을 적는 방법에 관계없이 정해짐을 보이고 Tor₁(M, N) 이라 한다. 두 자리를 바꾸어도 같고, 준동형과 유한 직합에 맞으며, M 이나 N 을 0 으로 만드는 스칼라는 Tor₁ 도 0 으로 만든다."
requires: [integers-modulo-n, module, module-homomorphism, kernel-and-image-of-module-homomorphism, generated-submodule, direct-sum-of-modules, independence-and-basis-of-modules, free-module-on-a-set, exact-sequence-of-modules, maximal-condition-on-submodules, permanence-of-the-maximal-condition, snake-lemma, module-of-homomorphisms, schanuel-lemma, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-with-a-quotient-ring, tensor-product-of-modules-examples, tensor-product-and-direct-sums, symmetry-and-associativity-of-tensor-product, right-exactness-of-tensor-product, flat-module]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Tor groups and flatness 절(Section 00LY), algebra.tex:18227–18247; Lemma 00LZ와 그 뒤의 문단, algebra.tex:18250–18300; Lemma 00M3, algebra.tex:18545–18632; Lemma 0AZ4, algebra.tex:18648–18659"
    checked: original
    note: "출처는 자유 분해를 하나 골라 모든 번호 i 의 Tor_i 를 정하고, 분해에 관계없다는 것(00LZ)을 사슬 복합체의 준동형과 호모토피로, 두 자리의 대칭(00M3)을 이중 복합체로 증명한다. 이 항목은 i = 1 만 다룬다. 집합 M 위의 자유 가군에서 M 으로 가는 전사 하나로 정의하고, 표시에 관계없다는 것과 대칭을 뱀 보조정리 하나로 함께 증명한다. 0AZ4 의 i = 1 인 경우가 (7)이며, 출처의 뇌터 환 가정을 이 항목은 극대 조건으로 적는다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8장 1절, Definition 8.1.5, p.166; Theorem 8.1.14 와 Definition 8.1.6, p.168; Theorem 8.1.15 의 1 과 2, p.169"
    checked: original
    note: "출처는 아벨군에서 다룬다. A 의 원소를 기저로 하는 자유 아벨군에서 A 로 가는 준동형과 그 핵으로 표준 자유 분해를 정하고, 핵의 포함 함수를 B 와 텐서곱한 준동형의 핵을 Tor(A, B) 로 정한다. 표준 표시로 정한 이 항목의 정의에서 R 이 ℤ 인 경우이다. 8.1.14 는 자유 분해마다의 완전열과 자연성, 8.1.15 의 1 과 2 는 (2)의 대칭과 (5)의 직합이다. 증명은 다른 책으로 돌린다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $M_1$, $N$, $N_1$이 $R$-가군이라 하자. $R$-준동형, 동형사상, 항등함수 $i_M$은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$는 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 짧은 완전열은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다. 텐서곱은 [[tensor-product-of-modules|가군의 텐서곱]]의 것, 준동형의 텐서곱은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것, 자리를 바꾸는 동형사상 $c_{M,N} : M \otimes_R N \to N \otimes_R M$은 [[symmetry-and-associativity-of-tensor-product|텐서곱의 교환과 결합]]의 것이다. 평탄하다는 말은 [[flat-module|평탄 가군]]의 것이고, $R^{(M)}$과 $e_x$는 [[free-module-on-a-set|집합 위의 자유 가군]]의 것이다.

**평탄 표시.** $F$가 평탄한 짧은 완전열
$$
\varepsilon :\ 0 \to K \xrightarrow{\ j\ } F \xrightarrow{\ p\ } M \to 0
$$
을 $M$의 **평탄 표시**(flat presentation)라 한다. $K$는 평탄하지 않아도 되고, $K$와 $F$는 유한생성이 아니어도 된다. 이때
$$
\begin{aligned}
&\operatorname{Tor}_\varepsilon(N) \\
&\ = \operatorname{Ker}(j \otimes i_N : K \otimes_R N \to F \otimes_R N)
\end{aligned}
$$
으로 쓴다. 이것은 $K \otimes_R N$의 부분가군이다.

**표준 표시.** $p_M : R^{(M)} \to M$을 모든 $x \in M$에서 $p_M(e_x) = x$인 하나뿐인 $R$-준동형, $K_M = \operatorname{Ker} p_M$, $j_M : K_M \to R^{(M)}$을 포함 함수라 하자. $p_M$은 전사이고 $R^{(M)}$은 평탄하므로
$$
\varepsilon_M :\ 0 \to K_M \xrightarrow{\ j_M\ } R^{(M)} \xrightarrow{\ p_M\ } M \to 0
$$
은 $M$의 평탄 표시이다. 이것을 $M$의 **표준 표시**라 한다.

**정의.** $R$-가군
$$
\begin{aligned}
&\operatorname{Tor}_1^R(M, N) = \operatorname{Tor}_{\varepsilon_M}(N) \\
&\quad = \operatorname{Ker}(j_M \otimes i_N)
\end{aligned}
$$
을 $M$과 $N$의 **첫째 꼬임곱**(first torsion product)이라 한다.

아래에서 $\varepsilon : 0 \to K \xrightarrow{j} F \xrightarrow{p} M \to 0$은 $M$의, $\varepsilon_1 : 0 \to K_1 \xrightarrow{j_1} F_1 \xrightarrow{p_1} M_1 \to 0$은 $M_1$의, $\eta : 0 \to L \xrightarrow{l} G \xrightarrow{q} N \to 0$은 $N$의 평탄 표시이고, $u : M \to M_1$과 $\psi : N \to N_1$은 $R$-준동형이다.

1. (표시에 관계없다) $\operatorname{Ker}(j \otimes i_N) \cong \operatorname{Tor}_1^R(M, N)$이다. 이 동형사상은 (3)의 (vi)의 $c_\varepsilon$으로 정한다.
2. (두 자리를 바꾸기) $t \in \operatorname{Tor}_\varepsilon(N)$이라 하자. $w \in K \otimes_R G$와 $v \in F \otimes_R L$이
   $$
   \begin{aligned}
   (i_K \otimes q)(w) &= t, \\
   (j \otimes i_G)(w) &= (i_F \otimes l)(v)
   \end{aligned}
   $$
   를 만족하면 $(w, v)$를 $t$의 **$(\varepsilon, \eta)$-쌍**이라 하자.
   - (i) $t$의 $(\varepsilon, \eta)$-쌍이 있고, $c_{M,L}\bigl((p \otimes i_L)(v)\bigr) \in L \otimes_R M$은 $t$의 모든 $(\varepsilon, \eta)$-쌍 $(w, v)$에서 같다.
   - (ii) $t$를 (i)의 값으로 보내는 함수
     $$
     \sigma_{\varepsilon,\eta} : \operatorname{Tor}_\varepsilon(N) \to \operatorname{Tor}_\eta(M)
     $$
     은 $R$-가군의 동형사상이고 그 역함수는 $\sigma_{\eta,\varepsilon}$이다.

   $\sigma_{M,N} = \sigma_{\varepsilon_M,\varepsilon_N}$으로 쓰면, $\sigma_{M,N} : \operatorname{Tor}_1^R(M, N) \to \operatorname{Tor}_1^R(N, M)$은 동형사상이고 역함수는 $\sigma_{N,M}$이다.
3. (평탄 표시와 준동형)
   - (i) $N$의 모든 평탄 표시 $\eta$에서
     $$
     \sigma_{\varepsilon_1,\eta} \circ u^N_{\varepsilon,\varepsilon_1} = (i_L \otimes u) \circ \sigma_{\varepsilon,\eta}
     $$
     인 $R$-준동형 $u^N_{\varepsilon,\varepsilon_1} : \operatorname{Tor}_\varepsilon(N) \to \operatorname{Tor}_{\varepsilon_1}(N)$이 정확히 하나 있다.
   - (ii) (올림으로 계산) $h : F \to F_1$이 $p_1 \circ h = u \circ p$인 $R$-준동형이고 $h_K : K \to K_1$이 $j_1 \circ h_K = h \circ j$인 하나뿐인 $R$-준동형([[schanuel-lemma|샤누엘 보조정리]]의 (5)의 (ii))이면, 모든 $t \in \operatorname{Tor}_\varepsilon(N)$에서 $u^N_{\varepsilon,\varepsilon_1}(t) = (h_K \otimes i_N)(t)$이다. 따라서 오른쪽은 $h$에 관계없다.
   - (iii) (공통 표시) $M_1$의 평탄 표시 $\varepsilon'' : 0 \to K'' \to F \oplus F_1 \xrightarrow{p''} M_1 \to 0$과, $p'' \circ h = u \circ p$인 $R$-준동형 $h : F \to F \oplus F_1$, $p'' \circ h_1 = p_1$인 $R$-준동형 $h_1 : F_1 \to F \oplus F_1$이 있다.
   - (iv) (계산 법칙) $(i_M)^N_{\varepsilon,\varepsilon}$은 항등함수이다. $u' : M_1 \to M_2$가 $R$-준동형이고 $\varepsilon_2$가 $M_2$의 평탄 표시이면 $(u' \circ u)^N_{\varepsilon,\varepsilon_2} = u'^N_{\varepsilon_1,\varepsilon_2} \circ u^N_{\varepsilon,\varepsilon_1}$이다. $u_1 : M \to M_1$도 $R$-준동형이고 $r \in R$이면 $(ru + u_1)^N_{\varepsilon,\varepsilon_1} = r\,u^N_{\varepsilon,\varepsilon_1} + (u_1)^N_{\varepsilon,\varepsilon_1}$이다. $u$가 동형사상이면 $u^N_{\varepsilon,\varepsilon_1}$도 동형사상이다.
   - (v) (둘째 자리) $i_K \otimes \psi$는 $\operatorname{Tor}_\varepsilon(N)$을 $\operatorname{Tor}_\varepsilon(N_1)$ 안으로 보낸다. 제한한 준동형을 $\operatorname{Tor}_\varepsilon(\psi) : \operatorname{Tor}_\varepsilon(N) \to \operatorname{Tor}_\varepsilon(N_1)$로 쓰면 $u^{N_1}_{\varepsilon,\varepsilon_1} \circ \operatorname{Tor}_\varepsilon(\psi) = \operatorname{Tor}_{\varepsilon_1}(\psi) \circ u^N_{\varepsilon,\varepsilon_1}$이다.
   - (vi) (표준 표시와 견주기) $c_\varepsilon = (i_M)^N_{\varepsilon_M,\varepsilon} : \operatorname{Tor}_1^R(M, N) \to \operatorname{Tor}_\varepsilon(N)$은 동형사상이다.
4. (함자) $u_\sharp : R^{(M)} \to R^{(M_1)}$이 모든 $x \in M$에서 $e_x$를 $e_{u(x)}$로 보내는 $R$-준동형이고 $u_K : K_M \to K_{M_1}$이 $j_{M_1} \circ u_K = u_\sharp \circ j_M$인 $R$-준동형이면, $u_K \otimes \psi$는 $\operatorname{Tor}_1^R(M, N)$을 $\operatorname{Tor}_1^R(M_1, N_1)$ 안으로 보낸다. 제한한 준동형을
   $$
   \begin{aligned}
   \operatorname{Tor}_1^R(u, \psi) :\ &\operatorname{Tor}_1^R(M, N) \\
   &\to \operatorname{Tor}_1^R(M_1, N_1)
   \end{aligned}
   $$
   로 쓴다.
   - (i) $\operatorname{Tor}_1^R(i_M, i_N)$은 항등함수이다. $u' : M_1 \to M_2$와 $\psi' : N_1 \to N_2$가 $R$-준동형이면 $\operatorname{Tor}_1^R(u' \circ u, \psi' \circ \psi) = \operatorname{Tor}_1^R(u', \psi') \circ \operatorname{Tor}_1^R(u, \psi)$이다. $u$와 $\psi$가 동형사상이면 $\operatorname{Tor}_1^R(u, \psi)$도 동형사상이다.
   - (ii) $u_1 : M \to M_1$과 $\psi_1 : N \to N_1$도 $R$-준동형이고 $r \in R$이면
     $$
     \begin{aligned}
     &\operatorname{Tor}_1^R(ru + u_1, \psi) \\
     &\quad = r\operatorname{Tor}_1^R(u, \psi) \\
     &\qquad + \operatorname{Tor}_1^R(u_1, \psi), \\
     &\operatorname{Tor}_1^R(u, r\psi + \psi_1) \\
     &\quad = r\operatorname{Tor}_1^R(u, \psi) \\
     &\qquad + \operatorname{Tor}_1^R(u, \psi_1)
     \end{aligned}
     $$
     이다. 특히 $u$나 $\psi$가 영 준동형이면 $\operatorname{Tor}_1^R(u, \psi)$도 영 준동형이다.
   - (iii) $\sigma_{M_1,N_1} \circ \operatorname{Tor}_1^R(u, \psi) = \operatorname{Tor}_1^R(\psi, u) \circ \sigma_{M,N}$이다.
   - (iv) $c_{\varepsilon_1} \circ \operatorname{Tor}_1^R(u, i_N) = u^N_{\varepsilon,\varepsilon_1} \circ c_\varepsilon$이고, $\operatorname{Tor}_\varepsilon(\psi) \circ c_\varepsilon = c_\varepsilon \circ \operatorname{Tor}_1^R(i_M, \psi)$이다. 둘째 식에서 왼쪽의 $c_\varepsilon$은 $N$에 대한 것이고 오른쪽의 $c_\varepsilon$은 $N_1$에 대한 것이다.
5. (유한 직합) $n \ge 0$이고 $M_1, \dots, M_n$이 $R$-가군의 열이며 $\operatorname{pr}_k$와 $\iota_k$가 [[direct-sum-of-modules|가군의 유한 직합]]의 사영과 포함이면, $t$를 $k$번째 성분이 $\operatorname{Tor}_1^R(\operatorname{pr}_k, i_N)(t)$인 원소로 보내는 함수
   $$
   \begin{aligned}
   &\operatorname{Tor}_1^R\Bigl(\bigoplus_{k=1}^{n} M_k, N\Bigr) \\
   &\quad \to \bigoplus_{k=1}^{n} \operatorname{Tor}_1^R(M_k, N)
   \end{aligned}
   $$
   은 동형사상이고, 역함수는 $(t_k)$를 $\sum_{k=1}^{n} \operatorname{Tor}_1^R(\iota_k, i_N)(t_k)$로 보낸다. 직합이 둘째 자리에 있어도 같다. $n = 0$으로 두면 $M$이나 $N$이 영가군일 때 $\operatorname{Tor}_1^R(M, N)$은 영가군이다.
6. (스칼라) $r \in R$이라 하자. $rM = \{0_M\}$이거나 $rN = \{0_N\}$이면 $r\operatorname{Tor}_1^R(M, N) = \{0\}$이다.
7. (유한생성) $R$가 [[maximal-condition-on-submodules|극대 조건]]을 갖고 $M$과 $N$이 [[generated-submodule|유한생성]]이면 $\operatorname{Tor}_1^R(M, N)$은 유한생성이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $M$, $M_1$, $N$, $N_1$ be $R$-modules. $R$-homomorphisms, isomorphisms and the identity function $i_M$ are those of module homomorphisms, $\operatorname{Ker}$ is that of the kernel and image of a module homomorphism, and short exact sequences are those of exact sequences and short exact sequences of modules. Tensor products are those of the tensor product of modules, tensor products of homomorphisms are those of the tensor product of module homomorphisms, and the swapping isomorphism $c_{M,N} : M \otimes_R N \to N \otimes_R M$ is that of the symmetry and associativity of the tensor product. Flatness is that of flat modules, and $R^{(M)}$ and $e_x$ are those of the free module on a set.

**Flat presentations.** A short exact sequence
$$
\varepsilon :\ 0 \to K \xrightarrow{\ j\ } F \xrightarrow{\ p\ } M \to 0
$$
with $F$ flat is called a **flat presentation** of $M$. $K$ need not be flat, and $K$ and $F$ need not be finitely generated. We then write
$$
\begin{aligned}
&\operatorname{Tor}_\varepsilon(N) \\
&\ = \operatorname{Ker}(j \otimes i_N : K \otimes_R N \to F \otimes_R N).
\end{aligned}
$$
This is a submodule of $K \otimes_R N$.

**The standard presentation.** Let $p_M : R^{(M)} \to M$ be the unique $R$-homomorphism with $p_M(e_x) = x$ for all $x \in M$, let $K_M = \operatorname{Ker} p_M$, and let $j_M : K_M \to R^{(M)}$ be the inclusion function. Since $p_M$ is surjective and $R^{(M)}$ is flat,
$$
\varepsilon_M :\ 0 \to K_M \xrightarrow{\ j_M\ } R^{(M)} \xrightarrow{\ p_M\ } M \to 0
$$
is a flat presentation of $M$. It is called the **standard presentation** of $M$.

**Definition.** The $R$-module
$$
\begin{aligned}
&\operatorname{Tor}_1^R(M, N) = \operatorname{Tor}_{\varepsilon_M}(N) \\
&\quad = \operatorname{Ker}(j_M \otimes i_N)
\end{aligned}
$$
is called the **first torsion product** of $M$ and $N$.

Below, $\varepsilon : 0 \to K \xrightarrow{j} F \xrightarrow{p} M \to 0$ is a flat presentation of $M$, $\varepsilon_1 : 0 \to K_1 \xrightarrow{j_1} F_1 \xrightarrow{p_1} M_1 \to 0$ one of $M_1$, $\eta : 0 \to L \xrightarrow{l} G \xrightarrow{q} N \to 0$ one of $N$, and $u : M \to M_1$ and $\psi : N \to N_1$ are $R$-homomorphisms.

1. (Independence of the presentation) $\operatorname{Ker}(j \otimes i_N) \cong \operatorname{Tor}_1^R(M, N)$. This isomorphism is given by $c_\varepsilon$ of (3)(vi).
2. (Swapping the two arguments) Let $t \in \operatorname{Tor}_\varepsilon(N)$. If $w \in K \otimes_R G$ and $v \in F \otimes_R L$ satisfy
   $$
   \begin{aligned}
   (i_K \otimes q)(w) &= t, \\
   (j \otimes i_G)(w) &= (i_F \otimes l)(v),
   \end{aligned}
   $$
   call $(w, v)$ an **$(\varepsilon, \eta)$-pair** of $t$.
   - (i) $t$ has an $(\varepsilon, \eta)$-pair, and $c_{M,L}\bigl((p \otimes i_L)(v)\bigr) \in L \otimes_R M$ is the same for all $(\varepsilon, \eta)$-pairs $(w, v)$ of $t$.
   - (ii) The function
     $$
     \sigma_{\varepsilon,\eta} : \operatorname{Tor}_\varepsilon(N) \to \operatorname{Tor}_\eta(M)
     $$
     sending $t$ to the value in (i) is an isomorphism of $R$-modules, and its inverse is $\sigma_{\eta,\varepsilon}$.

   Writing $\sigma_{M,N} = \sigma_{\varepsilon_M,\varepsilon_N}$, the function $\sigma_{M,N} : \operatorname{Tor}_1^R(M, N) \to \operatorname{Tor}_1^R(N, M)$ is an isomorphism with inverse $\sigma_{N,M}$.
3. (Flat presentations and homomorphisms)
   - (i) There is exactly one $R$-homomorphism $u^N_{\varepsilon,\varepsilon_1} : \operatorname{Tor}_\varepsilon(N) \to \operatorname{Tor}_{\varepsilon_1}(N)$ such that, for every flat presentation $\eta$ of $N$,
     $$
     \sigma_{\varepsilon_1,\eta} \circ u^N_{\varepsilon,\varepsilon_1} = (i_L \otimes u) \circ \sigma_{\varepsilon,\eta}.
     $$
   - (ii) (Computation by a lift) If $h : F \to F_1$ is an $R$-homomorphism with $p_1 \circ h = u \circ p$ and $h_K : K \to K_1$ is the unique $R$-homomorphism with $j_1 \circ h_K = h \circ j$ (Schanuel's lemma, (5)(ii)), then $u^N_{\varepsilon,\varepsilon_1}(t) = (h_K \otimes i_N)(t)$ for all $t \in \operatorname{Tor}_\varepsilon(N)$. Hence the right-hand side does not depend on $h$.
   - (iii) (A common presentation) There are a flat presentation $\varepsilon'' : 0 \to K'' \to F \oplus F_1 \xrightarrow{p''} M_1 \to 0$ of $M_1$, an $R$-homomorphism $h : F \to F \oplus F_1$ with $p'' \circ h = u \circ p$, and an $R$-homomorphism $h_1 : F_1 \to F \oplus F_1$ with $p'' \circ h_1 = p_1$.
   - (iv) (Rules) $(i_M)^N_{\varepsilon,\varepsilon}$ is the identity function. If $u' : M_1 \to M_2$ is an $R$-homomorphism and $\varepsilon_2$ is a flat presentation of $M_2$, then $(u' \circ u)^N_{\varepsilon,\varepsilon_2} = u'^N_{\varepsilon_1,\varepsilon_2} \circ u^N_{\varepsilon,\varepsilon_1}$. If $u_1 : M \to M_1$ is also an $R$-homomorphism and $r \in R$, then $(ru + u_1)^N_{\varepsilon,\varepsilon_1} = r\,u^N_{\varepsilon,\varepsilon_1} + (u_1)^N_{\varepsilon,\varepsilon_1}$. If $u$ is an isomorphism, so is $u^N_{\varepsilon,\varepsilon_1}$.
   - (v) (The second argument) $i_K \otimes \psi$ maps $\operatorname{Tor}_\varepsilon(N)$ into $\operatorname{Tor}_\varepsilon(N_1)$. Writing $\operatorname{Tor}_\varepsilon(\psi) : \operatorname{Tor}_\varepsilon(N) \to \operatorname{Tor}_\varepsilon(N_1)$ for the restricted homomorphism, $u^{N_1}_{\varepsilon,\varepsilon_1} \circ \operatorname{Tor}_\varepsilon(\psi) = \operatorname{Tor}_{\varepsilon_1}(\psi) \circ u^N_{\varepsilon,\varepsilon_1}$.
   - (vi) (Comparison with the standard presentation) $c_\varepsilon = (i_M)^N_{\varepsilon_M,\varepsilon} : \operatorname{Tor}_1^R(M, N) \to \operatorname{Tor}_\varepsilon(N)$ is an isomorphism.
4. (Functor) If $u_\sharp : R^{(M)} \to R^{(M_1)}$ is the $R$-homomorphism sending $e_x$ to $e_{u(x)}$ for all $x \in M$ and $u_K : K_M \to K_{M_1}$ is the $R$-homomorphism with $j_{M_1} \circ u_K = u_\sharp \circ j_M$, then $u_K \otimes \psi$ maps $\operatorname{Tor}_1^R(M, N)$ into $\operatorname{Tor}_1^R(M_1, N_1)$. We write
   $$
   \begin{aligned}
   \operatorname{Tor}_1^R(u, \psi) :\ &\operatorname{Tor}_1^R(M, N) \\
   &\to \operatorname{Tor}_1^R(M_1, N_1)
   \end{aligned}
   $$
   for the restricted homomorphism.
   - (i) $\operatorname{Tor}_1^R(i_M, i_N)$ is the identity function. If $u' : M_1 \to M_2$ and $\psi' : N_1 \to N_2$ are $R$-homomorphisms, then $\operatorname{Tor}_1^R(u' \circ u, \psi' \circ \psi) = \operatorname{Tor}_1^R(u', \psi') \circ \operatorname{Tor}_1^R(u, \psi)$. If $u$ and $\psi$ are isomorphisms, so is $\operatorname{Tor}_1^R(u, \psi)$.
   - (ii) If $u_1 : M \to M_1$ and $\psi_1 : N \to N_1$ are also $R$-homomorphisms and $r \in R$, then
     $$
     \begin{aligned}
     &\operatorname{Tor}_1^R(ru + u_1, \psi) \\
     &\quad = r\operatorname{Tor}_1^R(u, \psi) \\
     &\qquad + \operatorname{Tor}_1^R(u_1, \psi), \\
     &\operatorname{Tor}_1^R(u, r\psi + \psi_1) \\
     &\quad = r\operatorname{Tor}_1^R(u, \psi) \\
     &\qquad + \operatorname{Tor}_1^R(u, \psi_1).
     \end{aligned}
     $$
     In particular, if $u$ or $\psi$ is the zero homomorphism, so is $\operatorname{Tor}_1^R(u, \psi)$.
   - (iii) $\sigma_{M_1,N_1} \circ \operatorname{Tor}_1^R(u, \psi) = \operatorname{Tor}_1^R(\psi, u) \circ \sigma_{M,N}$.
   - (iv) $c_{\varepsilon_1} \circ \operatorname{Tor}_1^R(u, i_N) = u^N_{\varepsilon,\varepsilon_1} \circ c_\varepsilon$, and $\operatorname{Tor}_\varepsilon(\psi) \circ c_\varepsilon = c_\varepsilon \circ \operatorname{Tor}_1^R(i_M, \psi)$. In the second equation the $c_\varepsilon$ on the left is that for $N$ and the $c_\varepsilon$ on the right is that for $N_1$.
5. (Finite direct sums) If $n \ge 0$, $M_1, \dots, M_n$ is a sequence of $R$-modules, and $\operatorname{pr}_k$ and $\iota_k$ are the projections and inclusions of the finite direct sum of modules, then the function
   $$
   \begin{aligned}
   &\operatorname{Tor}_1^R\Bigl(\bigoplus_{k=1}^{n} M_k, N\Bigr) \\
   &\quad \to \bigoplus_{k=1}^{n} \operatorname{Tor}_1^R(M_k, N)
   \end{aligned}
   $$
   sending $t$ to the element whose $k$-th component is $\operatorname{Tor}_1^R(\operatorname{pr}_k, i_N)(t)$ is an isomorphism, and its inverse sends $(t_k)$ to $\sum_{k=1}^{n} \operatorname{Tor}_1^R(\iota_k, i_N)(t_k)$. The same holds when the direct sum is in the second argument. Taking $n = 0$, $\operatorname{Tor}_1^R(M, N)$ is a zero module when $M$ or $N$ is a zero module.
6. (Scalars) Let $r \in R$. If $rM = \{0_M\}$ or $rN = \{0_N\}$, then $r\operatorname{Tor}_1^R(M, N) = \{0\}$.
7. (Finite generation) If $R$ satisfies the maximal condition and $M$ and $N$ are finitely generated, then $\operatorname{Tor}_1^R(M, N)$ is finitely generated.
:::

## 직관

부분가군 $K \subseteq F$에 $N$을 텐서곱하면 $K \otimes_R N \to F \otimes_R N$이 단사가 아닐 수 있습니다. $K \otimes_R N$에서는 살아 있던 텐서가 $F$라는 더 넓은 곳에서는 $0$이 되기도 하기 때문입니다. $F$가 평탄하면, 이렇게 사라지는 텐서가 얼마나 있는지는 $K$와 $F$ 각각이 아니라 몫 $M = F/K$와 $N$만으로 정해집니다. 그 사라지는 부분을 모은 것이 $\operatorname{Tor}_1^R(M, N)$입니다.

$M$을 $F/K$로 적는 방법은 여러 가지입니다. 생성원을 많이 쓰면 $F$도 $K$도 커집니다. 그래도 $F$가 평탄하기만 하면 핵 $\operatorname{Tor}_\varepsilon(N)$은 동형인 채로 남습니다. $F$가 평탄하지 않으면 핵이 달라질 수 있다는 것은 아래 반례에서 봅니다.

왜 $M$만으로 정해질까요? $N$도 $0 \to L \to G \to N \to 0$으로 적어 놓고 보면, 사라지는 텐서 $t \in K \otimes_R N$을 $K \otimes_R G$로 끌어올려 $F \otimes_R G$로 보낸 것이 $F \otimes_R L$에서 옵니다. 그것을 $M \otimes_R L$로 내려보내면 이번에는 $M \otimes_R G$에서 사라지는 텐서가 됩니다. [[snake-lemma|뱀 보조정리]]의 세 걸음입니다. 도착한 곳에는 $K$도 $F$도 나오지 않으므로 표시에 관계없다는 것이 나오고, 같은 계산을 거꾸로 읽으면 두 자리를 바꾸어도 같다는 것이 나옵니다.

정의에서는 $M$의 원소 전체를 생성원으로 쓰는 표준 표시를 썼습니다. 이 표시는 아주 크지만 생성원을 고르지 않아도 됩니다. 실제로 계산할 때는 (1)에 따라 편한 표시를 씁니다.

## 증명

:::idea
$M$의 표시와 $N$의 표시를 함께 텐서곱한 그림에 뱀 보조정리를 써서 $\operatorname{Tor}_\varepsilon(N)$과 $\operatorname{Tor}_\eta(M)$ 사이의 동형사상을 얻는다. $\eta$를 그대로 두고 $\varepsilon$을 바꾸면 표시에 관계없다는 것이, $\varepsilon$과 $\eta$의 구실을 바꾸면 대칭이 나온다.
:::

:::hint
$K \otimes_R L \to K \otimes_R G \to K \otimes_R N \to 0$에서 $F \otimes_R L \to F \otimes_R G \to F \otimes_R N$으로 가는 세로 사상의 핵과 여핵은 무엇인가? $F$와 $G$가 평탄하다는 것은 각각 어디에 필요한가?
:::

:::hint
$\varepsilon$과 $\varepsilon_1$ 사이에 올림이 없어도, $F \oplus F_1$에서 $M_1$로 가는 전사를 만들면 두 표시가 모두 그 안에 들어간다.
:::

:::proof
**표준 표시.** $x \in M$이면 $p_M(e_x) = x$이므로 $p_M$은 전사이다. $p_M$이 정확히 하나 있다는 것은 집합 위의 자유 가군의 (4)이고, $R^{(M)}$이 평탄하다는 것은 평탄 가군의 (3)이다. 가군의 완전열과 짧은 완전열의 (4)의 (ii)에 의해 $\varepsilon_M$은 짧은 완전열이다.

아래에서 준동형의 텐서곱의 합성은 모두 준동형의 텐서곱의 (2)로, 자리 바꾸기 $c$와의 교환은 텐서곱의 교환과 결합의 (1)로 계산한다.

**(2)** (i)과 (ii)의 앞부분. 다음 그림을 보자.
$$
\begin{array}{ccccc}
K {\otimes_R} L & \!\!\to\!\! & K {\otimes_R} G & \!\!\to\!\! & K {\otimes_R} N \\
\Big\downarrow{\scriptstyle \alpha} & & \Big\downarrow{\scriptstyle \beta} & & \Big\downarrow{\scriptstyle \gamma} \\
F {\otimes_R} L & \!\!\to\!\! & F {\otimes_R} G & \!\!\to\!\! & F {\otimes_R} N
\end{array}
$$
세로 사상은 $\alpha = j \otimes i_L$, $\beta = j \otimes i_G$, $\gamma = j \otimes i_N$이고, 가로 사상은 $l$과 $q$의 왼쪽에 $i_K$나 $i_F$를 텐서곱한 것이다. 두 네모는 가환이다. 윗줄은 [[right-exactness-of-tensor-product|텐서곱의 오른쪽 완전성]]의 (1)에 의해 가운데에서 완전하고 오른쪽 사상이 전사이다. 아랫줄도 가운데에서 완전하고, $F$가 평탄하므로 $i_F \otimes l$은 단사이다. 따라서 이것은 뱀 그림이다.

뱀 준동형을 $\delta : \operatorname{Ker} \gamma \to \operatorname{Coker} \alpha$, $i_F \otimes l$이 유도하는 준동형을 $\bar{h} : \operatorname{Coker} \alpha \to \operatorname{Coker} \beta$라 하자. $\operatorname{Ker} \gamma = \operatorname{Tor}_\varepsilon(N)$이고, 뱀 보조정리의 (3)에 의해 $t \in \operatorname{Ker} \gamma$의 $\delta$-쌍은 정확히 $t$의 $(\varepsilon, \eta)$-쌍이며, $t$의 모든 $(\varepsilon, \eta)$-쌍 $(w, v)$에서 $\delta(t) = v + \operatorname{Ran} \alpha$이다. $G$가 평탄하므로 $\beta$는 단사이고 $\operatorname{Ker} \beta = \{0\}$이다. 뱀 보조정리의 (4)의 (ii)에 의해 $\operatorname{Ker} \delta = \{0\}$이므로 $\delta$는 단사이고, (4)의 (iii)에 의해 $\operatorname{Ran} \delta = \operatorname{Ker} \bar{h}$이다.

$K \to F \to M \to 0$에 $L$과 $G$를 텐서곱한 열은 완전하므로, 뱀 보조정리의 (1)의 (iii)에 의해 $a(v + \operatorname{Ran} \alpha) = (p \otimes i_L)(v)$인 동형사상 $a : \operatorname{Coker} \alpha \to M \otimes_R L$과 $b(z + \operatorname{Ran} \beta) = (p \otimes i_G)(z)$인 동형사상 $b : \operatorname{Coker} \beta \to M \otimes_R G$가 있다. $v \in F \otimes_R L$이면
$$
\begin{aligned}
&b\bigl(\bar{h}(v + \operatorname{Ran} \alpha)\bigr) \\
&\quad = (p \otimes i_G)\bigl((i_F \otimes l)(v)\bigr) \\
&\quad = (i_M \otimes l)\bigl((p \otimes i_L)(v)\bigr)
\end{aligned}
$$
이므로 $b \circ \bar{h} = (i_M \otimes l) \circ a$이다. 따라서 $a(\operatorname{Ker} \bar{h}) = \operatorname{Ker}(i_M \otimes l)$이고, $a \circ \delta$는 $\operatorname{Tor}_\varepsilon(N)$에서 $\operatorname{Ker}(i_M \otimes l)$로의 동형사상이다. 그 값은 $t$의 모든 $(\varepsilon, \eta)$-쌍 $(w, v)$에서 $(p \otimes i_L)(v)$이다. $c_{M,G} \circ (i_M \otimes l) = (l \otimes i_M) \circ c_{M,L}$이고 $c_{M,G}$와 $c_{M,L}$은 동형사상이므로 $c_{M,L}$은 $\operatorname{Ker}(i_M \otimes l)$을 $\operatorname{Ker}(l \otimes i_M) = \operatorname{Tor}_\eta(M)$ 위로 보낸다. 그러므로 (i)이 성립하고 $\sigma_{\varepsilon,\eta} : \operatorname{Tor}_\varepsilon(N) \to \operatorname{Tor}_\eta(M)$은 동형사상이다.

역함수. $t \in \operatorname{Tor}_\varepsilon(N)$이고 $(w, v)$가 $t$의 $(\varepsilon, \eta)$-쌍, $s = \sigma_{\varepsilon,\eta}(t)$라 하자. $w' = c_{F,L}(v) \in L \otimes_R F$, $v' = c_{K,G}(w) \in G \otimes_R K$로 두면
$$
\begin{aligned}
(i_L \otimes p)(w') &= c_{M,L}\bigl((p \otimes i_L)(v)\bigr) = s, \\
(l \otimes i_F)(w') &= c_{F,G}\bigl((i_F \otimes l)(v)\bigr) \\
&= c_{F,G}\bigl((j \otimes i_G)(w)\bigr) \\
&= (i_G \otimes j)(v')
\end{aligned}
$$
이다. 곧 $(w', v')$은 $s \in \operatorname{Tor}_\eta(M)$의 $(\eta, \varepsilon)$-쌍이다. 따라서
$$
\begin{aligned}
\sigma_{\eta,\varepsilon}(s) &= c_{N,K}\bigl((q \otimes i_K)(v')\bigr) \\
&= c_{N,K}\bigl(c_{K,N}((i_K \otimes q)(w))\bigr) = t
\end{aligned}
$$
이다. 그러므로 $\sigma_{\eta,\varepsilon} \circ \sigma_{\varepsilon,\eta}$는 항등함수이고, $\sigma_{\varepsilon,\eta}$가 전단사이므로 $\sigma_{\eta,\varepsilon}$은 그 역함수이다. 마지막 문장은 $\varepsilon = \varepsilon_M$, $\eta = \varepsilon_N$으로 둔 것이다.

**(3)** 먼저 (ii)의 $h$가 있을 때를 본다. $h$와 $h_K$가 (ii)와 같다고 하자. $(j_1 \otimes i_N) \circ (h_K \otimes i_N) = (h \otimes i_N) \circ (j \otimes i_N)$이므로 $h_K \otimes i_N$은 $\operatorname{Tor}_\varepsilon(N)$을 $\operatorname{Tor}_{\varepsilon_1}(N)$ 안으로 보낸다. 다음을 보인다.

(가) 모든 $\eta$와 모든 $t \in \operatorname{Tor}_\varepsilon(N)$에서 $\sigma_{\varepsilon_1,\eta}\bigl((h_K \otimes i_N)(t)\bigr) = (i_L \otimes u)\bigl(\sigma_{\varepsilon,\eta}(t)\bigr)$이다.

$(w, v)$가 $t$의 $(\varepsilon, \eta)$-쌍이라 하고 $w_1 = (h_K \otimes i_G)(w)$, $v_1 = (h \otimes i_L)(v)$라 하자. 그러면
$$
\begin{aligned}
&(i_{K_1} \otimes q)(w_1) \\
&\quad = (h_K \otimes i_N)\bigl((i_K \otimes q)(w)\bigr) \\
&\quad = (h_K \otimes i_N)(t), \\
&(j_1 \otimes i_G)(w_1) \\
&\quad = (h \otimes i_G)\bigl((j \otimes i_G)(w)\bigr) \\
&\quad = (h \otimes i_G)\bigl((i_F \otimes l)(v)\bigr) \\
&\quad = (i_{F_1} \otimes l)(v_1)
\end{aligned}
$$
이므로 $(w_1, v_1)$은 $(h_K \otimes i_N)(t)$의 $(\varepsilon_1, \eta)$-쌍이다. 또
$$
\begin{aligned}
&c_{M_1,L}\bigl((p_1 \otimes i_L)(v_1)\bigr) \\
&\quad = c_{M_1,L}\bigl((u \otimes i_L)((p \otimes i_L)(v))\bigr) \\
&\quad = (i_L \otimes u)\bigl(c_{M,L}((p \otimes i_L)(v))\bigr)
\end{aligned}
$$
이므로 (가)가 성립한다.

(iii) 모든 $a \in F$, $b \in F_1$에서 $p''(a, b) = u(p(a)) + p_1(b)$로 두면, 가군의 유한 직합의 (5)의 (i)에 의해 $p'' : F \oplus F_1 \to M_1$은 $R$-준동형이다. $p_1$이 전사이므로 $p''$도 전사이다. $F \oplus F_1$은 평탄 가군의 (2)에 의해 평탄하다. 따라서 $K'' = \operatorname{Ker} p''$과 포함 함수로 $M_1$의 평탄 표시 $\varepsilon''$을 얻는다. $h(a) = (a, 0)$, $h_1(b) = (0, b)$로 두면 $p'' \circ h = u \circ p$이고 $p'' \circ h_1 = p_1$이다.

(i) $\eta$ 하나에 대해서는 조건을 만족하는 준동형이 정확히 하나 있다. $(l \otimes i_{M_1}) \circ (i_L \otimes u) = (i_G \otimes u) \circ (l \otimes i_M)$이므로 $i_L \otimes u$는 $\operatorname{Tor}_\eta(M)$을 $\operatorname{Tor}_\eta(M_1)$ 안으로 보내고, $\sigma_{\varepsilon_1,\eta}$가 동형사상이므로 그 준동형은
$$
u^\eta = (\sigma_{\varepsilon_1,\eta})^{-1} \circ (i_L \otimes u) \circ \sigma_{\varepsilon,\eta}
$$
이다. 이것이 $\eta$에 관계없음을 보이면 된다. (iii)의 $\varepsilon''$, $h$, $h_1$을 잡고 $j'' : K'' \to F \oplus F_1$을 포함 함수라 하자. $h$와 $h_1$이 정하는 $K \to K''$과 $K_1 \to K''$을 $h_K$, $h_{1,K}$라 하자. $h_K \otimes i_N$과 $h_{1,K} \otimes i_N$의 제한을
$$
\begin{aligned}
A &: \operatorname{Tor}_\varepsilon(N) \to \operatorname{Tor}_{\varepsilon''}(N), \\
B &: \operatorname{Tor}_{\varepsilon_1}(N) \to \operatorname{Tor}_{\varepsilon''}(N)
\end{aligned}
$$
로 쓴다. $h$는 $u$에 대한, $h_1$은 $i_{M_1}$에 대한 (ii)의 조건을 만족하므로 (가)에 의해 모든 $\eta$에서
$$
\begin{aligned}
\sigma_{\varepsilon'',\eta} \circ A &= (i_L \otimes u) \circ \sigma_{\varepsilon,\eta}, \\
\sigma_{\varepsilon'',\eta} \circ B &= \sigma_{\varepsilon_1,\eta}
\end{aligned}
$$
이다. 둘째 식에서 $B$는 동형사상이다. 첫째 식에 $(\sigma_{\varepsilon_1,\eta})^{-1} = B^{-1} \circ (\sigma_{\varepsilon'',\eta})^{-1}$을 합성하면 $u^\eta = B^{-1} \circ A$이다. 오른쪽에는 $\eta$가 나오지 않는다. $N$의 평탄 표시는 표준 표시 $\varepsilon_N$이 있으므로 $u^N_{\varepsilon,\varepsilon_1} = B^{-1} \circ A$가 조건을 만족하는 하나뿐인 준동형이다.

(ii) (가)에 의해 $h_K \otimes i_N$의 제한은 모든 $\eta$에서 (i)의 조건을 만족한다. (i)의 유일성에 의해 그것은 $u^N_{\varepsilon,\varepsilon_1}$이다.

(iv) $\eta = \varepsilon_N$에서 (i)의 식을 확인하면 된다. $i_L \otimes i_M$은 항등함수이므로 첫째 문장이 나온다. $(i_L \otimes u') \circ (i_L \otimes u) = i_L \otimes (u' \circ u)$이므로 $u'^N_{\varepsilon_1,\varepsilon_2} \circ u^N_{\varepsilon,\varepsilon_1}$은 $u' \circ u$에 대한 식을 만족한다. 준동형의 텐서곱의 (3)에 의해 $i_L \otimes (ru + u_1) = r(i_L \otimes u) + i_L \otimes u_1$이므로 $r\,u^N_{\varepsilon,\varepsilon_1} + (u_1)^N_{\varepsilon,\varepsilon_1}$은 $ru + u_1$에 대한 식을 만족한다. $u$가 동형사상이면 $(u^{-1})^N_{\varepsilon_1,\varepsilon}$이 앞의 두 문장에 의해 $u^N_{\varepsilon,\varepsilon_1}$의 역함수이다.

(v) $(j \otimes i_{N_1}) \circ (i_K \otimes \psi) = (i_F \otimes \psi) \circ (j \otimes i_N)$이므로 앞의 말이 성립한다. 뒤의 등식을 보인다. (iii)의 $\varepsilon''$을 잡고, 위의 $A$, $B$를 $N$에 대해 $A_N$, $B_N$, $N_1$에 대해 $A_{N_1}$, $B_{N_1}$로 쓴다. $(h_K \otimes i_{N_1}) \circ (i_K \otimes \psi) = (i_{K''} \otimes \psi) \circ (h_K \otimes i_N)$이므로
$$
A_{N_1} \circ \operatorname{Tor}_\varepsilon(\psi) = \operatorname{Tor}_{\varepsilon''}(\psi) \circ A_N
$$
이고, 같은 계산으로 $B_{N_1} \circ \operatorname{Tor}_{\varepsilon_1}(\psi) = \operatorname{Tor}_{\varepsilon''}(\psi) \circ B_N$이다. 따라서
$$
\begin{aligned}
&B_{N_1} \circ \operatorname{Tor}_{\varepsilon_1}(\psi) \circ u^N_{\varepsilon,\varepsilon_1} \\
&\quad = \operatorname{Tor}_{\varepsilon''}(\psi) \circ B_N \circ (B_N)^{-1} \circ A_N \\
&\quad = A_{N_1} \circ \operatorname{Tor}_\varepsilon(\psi) \\
&\quad = B_{N_1} \circ u^{N_1}_{\varepsilon,\varepsilon_1} \circ \operatorname{Tor}_\varepsilon(\psi)
\end{aligned}
$$
이고 $B_{N_1}$은 단사이므로 등식이 나온다.

(vi) $i_M$은 동형사상이므로 (iv)의 마지막 문장이다.

**(1)** $\operatorname{Ker}(j \otimes i_N) = \operatorname{Tor}_\varepsilon(N)$이므로 (3)의 (vi)이다.

**(4)** $u_\sharp$은 집합 위의 자유 가군의 (7)의 것이고, 모든 $x \in M$에서 $p_{M_1}(u_\sharp(e_x)) = u(x) = u(p_M(e_x))$이므로 그 항목의 (4)의 유일성에 의해 $p_{M_1} \circ u_\sharp = u \circ p_M$이다. 따라서 $u_K$가 정확히 하나 있고, (3)의 (ii)에 의해 $u_K \otimes i_N$의 제한은 $u^N_{\varepsilon_M,\varepsilon_{M_1}}$이다. $u_K \otimes \psi = (i_{K_{M_1}} \otimes \psi) \circ (u_K \otimes i_N)$이므로 (3)의 (v)에 의해 $u_K \otimes \psi$는 $\operatorname{Tor}_1^R(M, N)$을 $\operatorname{Tor}_1^R(M_1, N_1)$ 안으로 보내고
$$
\begin{aligned}
\operatorname{Tor}_1^R(u, \psi) &= \operatorname{Tor}_{\varepsilon_{M_1}}(\psi) \circ u^N_{\varepsilon_M,\varepsilon_{M_1}} \\
&= u^{N_1}_{\varepsilon_M,\varepsilon_{M_1}} \circ \operatorname{Tor}_{\varepsilon_M}(\psi)
\end{aligned}
$$
이다. 이 식을 (나)라 하자.

(i) $i_K \otimes i_N$은 항등함수이고, $(i_K \otimes \psi') \circ (i_K \otimes \psi) = i_K \otimes (\psi' \circ \psi)$이므로 $\operatorname{Tor}_\varepsilon(i_N)$은 항등함수이고 $\operatorname{Tor}_\varepsilon(\psi' \circ \psi) = \operatorname{Tor}_\varepsilon(\psi') \circ \operatorname{Tor}_\varepsilon(\psi)$이다. 이것과 (나), (3)의 (iv)와 (v)에서 앞의 두 문장이 나온다. $u$와 $\psi$가 동형사상이면 $\operatorname{Tor}_1^R(u^{-1}, \psi^{-1})$이 역함수이다.

(ii) 첫째 식은 (나)와 (3)의 (iv)에서 나온다. 준동형의 텐서곱의 (3)에 의해 $\operatorname{Tor}_\varepsilon(r\psi + \psi_1) = r\operatorname{Tor}_\varepsilon(\psi) + \operatorname{Tor}_\varepsilon(\psi_1)$이므로 둘째 식도 (나)에서 나온다. $u$가 영 준동형이면 $u = 1u + u$이고, 첫째 식에 의해 $\operatorname{Tor}_1^R(u, \psi) = \operatorname{Tor}_1^R(u, \psi) + \operatorname{Tor}_1^R(u, \psi)$이므로 $\operatorname{Tor}_1^R(u, \psi)$는 영 준동형이다. $\psi$가 영 준동형일 때도 둘째 식으로 같은 계산을 한다.

(iii) $(i_N)_\sharp$은 항등함수이므로 $(i_N)_K = i_{K_N}$이고, $\operatorname{Tor}_1^R(i_N, u)$는 $i_{K_N} \otimes u$의 제한이다. (3)의 (i)을 $\varepsilon = \varepsilon_M$, $\varepsilon_1 = \varepsilon_{M_1}$, $\eta = \varepsilon_N$에 쓰면
$$
\begin{aligned}
&\sigma_{M_1,N} \circ \operatorname{Tor}_1^R(u, i_N) \\
&\quad = \operatorname{Tor}_1^R(i_N, u) \circ \sigma_{M,N}
\end{aligned}
$$
이다. 이 식을 $\psi : N \to N_1$과 $M_1$에 쓰면 $\sigma_{N_1,M_1} \circ \operatorname{Tor}_1^R(\psi, i_{M_1}) = \operatorname{Tor}_1^R(i_{M_1}, \psi) \circ \sigma_{N,M_1}$이고, 양쪽의 왼쪽에 $\sigma_{M_1,N_1}$을, 오른쪽에 $\sigma_{M_1,N}$을 합성하면 (2)의 (ii)에 의해
$$
\begin{aligned}
&\sigma_{M_1,N_1} \circ \operatorname{Tor}_1^R(i_{M_1}, \psi) \\
&\quad = \operatorname{Tor}_1^R(\psi, i_{M_1}) \circ \sigma_{M_1,N}
\end{aligned}
$$
이다. (i)에 의해 $\operatorname{Tor}_1^R(u, \psi) = \operatorname{Tor}_1^R(i_{M_1}, \psi) \circ \operatorname{Tor}_1^R(u, i_N)$이고 $\operatorname{Tor}_1^R(\psi, u) = \operatorname{Tor}_1^R(\psi, i_{M_1}) \circ \operatorname{Tor}_1^R(i_N, u)$이므로 두 식을 이으면 된다.

(iv) (나)에 의해 $\operatorname{Tor}_1^R(u, i_N) = u^N_{\varepsilon_M,\varepsilon_{M_1}}$이다. (3)의 (iv)에 의해 첫째 식의 양쪽은 모두 $u^N_{\varepsilon_M,\varepsilon_1}$이다. $\operatorname{Tor}_1^R(i_M, \psi) = \operatorname{Tor}_{\varepsilon_M}(\psi)$이므로 둘째 식은 (3)의 (v)를 $i_M$과 $\varepsilon_M$, $\varepsilon$에 쓴 것이다.

**(5)** $P = \bigoplus_{k=1}^{n} M_k$라 하고 $T(u) = \operatorname{Tor}_1^R(u, i_N)$으로 줄여 쓰자. 가군의 유한 직합의 (4)에 의해 $\operatorname{pr}_k \circ \iota_k = i_{M_k}$이고 $m \ne k$이면 $\operatorname{pr}_m \circ \iota_k$는 영 준동형이며 $\sum_{k=1}^{n} \iota_k \circ \operatorname{pr}_k = i_P$이다. 여기서 합은 [[module-of-homomorphisms|준동형의 가군]]의 것이고 $n = 0$이면 영 준동형이다. (4)의 (i)과 (ii)에 의해 $T(\operatorname{pr}_k) \circ T(\iota_k)$는 항등함수이고 $m \ne k$이면 $T(\operatorname{pr}_m) \circ T(\iota_k)$는 영 준동형이며
$$
\begin{aligned}
&\sum_{k=1}^{n} T(\iota_k) \circ T(\operatorname{pr}_k) \\
&\quad = T\Bigl(\sum_{k=1}^{n} \iota_k \circ \operatorname{pr}_k\Bigr) = T(i_P)
\end{aligned}
$$
는 항등함수이다. $t$를 $(T(\operatorname{pr}_k)(t))_k$로 보내는 함수와 $(t_k)$를 $\sum_{k=1}^{n} T(\iota_k)(t_k)$로 보내는 함수는 가군의 유한 직합의 (5)에 의해 $R$-준동형이고, 앞의 세 사실에 의해 두 합성이 모두 항등함수이다. 직합이 둘째 자리에 있으면 $\operatorname{Tor}_1^R(i_M, -)$로 같은 계산을 한다.

영가군 $Z$에서 $i_Z$는 영 준동형이므로 $n = 0$인 경우의 결론은 (4)의 (i)과 (ii)로도 나온다. $\operatorname{Tor}_1^R(Z, N)$의 항등함수가 영 준동형이기 때문이다.

**(6)** $rM = \{0_M\}$이면 $ri_M$은 영 준동형이다. (4)의 (i)과 (ii)에 의해 $\operatorname{Tor}_1^R(M, N)$의 모든 원소를 $r$배하는 준동형은 $r\operatorname{Tor}_1^R(i_M, i_N) = \operatorname{Tor}_1^R(ri_M, i_N)$이고 영 준동형이다. $rN = \{0_N\}$이면 $\operatorname{Tor}_1^R(i_M, ri_N)$으로 같은 계산을 한다.

**(7)** $n \ge 0$이고 $x_1, \dots, x_n$이 $M$을 생성한다고 하자. $p(r_1, \dots, r_n) = \sum_{k=1}^{n} r_k x_k$인 $p : R^n \to M$은 전사 $R$-준동형이고 $R^n$은 평탄 가군의 (3)에 의해 평탄하다. $K = \operatorname{Ker} p$는 [[permanence-of-the-maximal-condition|극대 조건의 유전]]의 (3)의 (ii)에 의해 유한생성이다. 가군의 텐서곱의 (6)에 의해 $K \otimes_R N$은 유한생성이고, 다시 극대 조건의 유전의 (3)의 (ii)에 의해 그 부분가군 $\operatorname{Ker}(j \otimes i_N)$도 유한생성이다. (1)에 의해 이것은 $\operatorname{Tor}_1^R(M, N)$과 동형이다.
:::

## 예시와 반례

:::example[두 표시로 계산한 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_6, \mathbb{Z}_4)$]
[[integers-modulo-n|법 n의 정수]]를 $\mathbb{Z}$-가군으로 봅시다. 첫째 표시는 $0 \to 6\mathbb{Z} \to \mathbb{Z} \to \mathbb{Z}_6 \to 0$입니다. $1$을 $6$으로 보내는 동형사상 $\mathbb{Z} \to 6\mathbb{Z}$가 있으므로, [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (1)에 의해 $6\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_4$의 원소는 $[b] \in \mathbb{Z}_4$로 $6 \otimes [b]$로 한 가지로 쓰입니다. $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_4$로 보내면 $6 \otimes [b] = 1 \otimes [6b]$이고, 이것이 $0$인 것은 $b$가 짝수일 때입니다. 핵은 $\{0, 6 \otimes [2]\}$입니다.

둘째 표시는 $p(a, b) = [2a + 3b]$인 $p : \mathbb{Z}^2 \to \mathbb{Z}_6$으로 만듭니다. $2a + 3b$가 $6$의 배수인 것은 $a$가 $3$의 배수이고 $b$가 짝수일 때이므로 핵 $K$는 $(3, 0)$과 $(0, 2)$를 [[independence-and-basis-of-modules|기저]]로 갖습니다. [[tensor-product-and-direct-sums|텐서곱과 직합]]의 (2)에 의해 $K \otimes_{\mathbb{Z}} \mathbb{Z}_4$의 원소는 $[c], [d] \in \mathbb{Z}_4$로 $(3, 0) \otimes [c] + (0, 2) \otimes [d]$로 한 가지로 쓰입니다. 이것이 $\mathbb{Z}^2 \otimes_{\mathbb{Z}} \mathbb{Z}_4$에서 $0$인 것은 $[3c] = [0]$이고 $[2d] = [0]$일 때, 곧 $[c] = [0]$이고 $d$가 짝수일 때입니다. 핵은 역시 원소가 둘이고 $0$이 아닌 원소는 $(0, 2) \otimes [2]$입니다.

두 표시를 잇는 올림으로 $h(1) = (2, -1)$을 쓸 수 있습니다. $p(2, -1) = [1]$이기 때문입니다. $h(6) = (12, -6) = 4(3, 0) - 3(0, 2)$이므로 $6 \otimes [2]$는 $(3, 0) \otimes [8] + (0, 2) \otimes [-6] = (0, 2) \otimes [2]$로 갑니다. 올림을 $h(1) = (-1, 1)$로 바꾸면 $h(6) = -2(3, 0) + 3(0, 2)$이고 $6 \otimes [2]$는 $(3, 0) \otimes [-4] + (0, 2) \otimes [6] = (0, 2) \otimes [2]$로 갑니다. (3)의 (ii)가 말하는 대로 올림이 달라도 결과가 같습니다.
:::

:::example[쌍을 따라가 보기]
$M = N = \mathbb{Z}_2$이고 $\varepsilon = \eta$가 $0 \to 2\mathbb{Z} \to \mathbb{Z} \to \mathbb{Z}_2 \to 0$이라 합시다. $t = 2 \otimes [1] \in 2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$는 $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$에서 $1 \otimes [2] = 0$이므로 $\operatorname{Tor}_\varepsilon(\mathbb{Z}_2)$에 속합니다. $w = 2 \otimes 1 \in 2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}$로 끌어올리고 $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}$로 보내면 $2 \otimes 1 = 1 \otimes 2$입니다. 따라서 $v = 1 \otimes 2 \in \mathbb{Z} \otimes_{\mathbb{Z}} 2\mathbb{Z}$로 두면 $(w, v)$가 $t$의 $(\varepsilon, \eta)$-쌍입니다. $v$를 $\mathbb{Z}_2 \otimes_{\mathbb{Z}} 2\mathbb{Z}$로 내리면 $[1] \otimes 2$이고, 자리를 바꾸면 $\sigma_{\varepsilon,\eta}(t) = 2 \otimes [1]$입니다.
:::

:::counterexample[$F$가 평탄하지 않으면 핵이 달라질 수 있다]
$0 \to \{0\} \to \mathbb{Z}_2 \to \mathbb{Z}_2 \to 0$도 짧은 완전열입니다. 그러나 가운데의 $\mathbb{Z}_2$는 평탄 가군의 (9)에 의해 평탄하지 않으므로 $\mathbb{Z}_2$의 평탄 표시가 아닙니다. $\{0\} \otimes_{\mathbb{Z}} \mathbb{Z}_2$는 영가군이므로 이 열에서 얻는 핵은 $\{0\}$입니다. 한편 [[tensor-product-of-modules-examples|가군의 텐서곱의 예]]의 (1)에 의해 $2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2 \to \mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$는 영 준동형이고 $2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2 \cong \mathbb{Z}_2$이므로, (1)에 의해 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_2, \mathbb{Z}_2) \cong \mathbb{Z}_2$이고 영가군이 아닙니다.
:::

## 확인 질문

:::check[$M$이 영가군일 때 표준 표시로 $\operatorname{Tor}_1^R(M, N)$을 직접 계산하면?]
$M = \{0\}$이면 $R^{(M)}$은 $e_0$ 하나를 기저로 갖고 $p_M$은 영 준동형입니다. 따라서 $K_M = R^{(M)}$이고 $j_M$은 항등함수입니다. $j_M \otimes i_N$도 항등함수이므로 핵은 $\{0\}$입니다. (5)의 마지막 문장과 맞습니다. 표준 표시의 핵 $K_M$은 영가군이 아니지만 $\operatorname{Tor}_1^R(M, N)$은 영가군입니다.
:::

:::check[$\mathbb{Z}$-가군 $M$과 $N$이 $3M = \{0\}$, $5N = \{0\}$을 만족하면 $\operatorname{Tor}_1^{\mathbb{Z}}(M, N)$은?]
영가군입니다. (6)에 의해 $T = \operatorname{Tor}_1^{\mathbb{Z}}(M, N)$은 $3T = \{0\}$이고 $5T = \{0\}$입니다. $1 = 2 \cdot 3 - 5$이므로 모든 $t \in T$에서 $t = 2(3t) - 5t = 0$입니다. $M$과 $N$은 유한생성이 아니어도 됩니다.
:::
