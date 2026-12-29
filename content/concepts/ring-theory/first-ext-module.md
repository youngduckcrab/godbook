---
title: 유한생성 가군의 Ext¹
title_en: The First Ext Module of a Finitely Generated Module
aliases: [첫째 확대 가군, Ext¹, Ext 가군, 유한 자유 표시, Ext¹의 여섯 항 완전열, first Ext module, Ext functor, Ext group, finite free presentation]
kind: theorem
field: ring-theory
msc: ["13D07", "13C10"]
level: undergrad
summary: "유한생성 가군 M 을 유한한 기저가 있는 가군 F 의 몫으로 적으면 핵 K 에서 N 으로 가는 준동형 가운데 F 로 넓혀지지 않는 것이 있을 수 있다. 그 어긋남을 재는 몫가군이 Ext¹ 이다. 적는 방법 사이의 동형이 하나로 정해짐을 보이고, 여섯 항의 완전열, 사영 가군과 바에르 조건의 판정, 순환 가군의 계산을 다룬다."
requires: [greatest-common-divisor, integers-modulo-n, integer-cancellation, ideal, module, module-homomorphism, kernel-and-image-of-module-homomorphism, generated-submodule, quotient-module, first-isomorphism-theorem-for-modules, cyclic-module-and-annihilator, direct-sum-of-modules, independence-and-basis-of-modules, finitely-generated-abelian-group, fundamental-theorem-of-finitely-generated-abelian-groups, exact-sequence-of-modules, snake-lemma, split-exact-sequence, module-of-homomorphisms, left-exactness-of-hom, finitely-generated-projective-module, finitely-presented-module, schanuel-lemma, baer-condition, divisible-module, tensor-product-with-a-quotient-ring]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Ext groups 절, Lemma 00LS, algebra.tex:17511–17558; Ext 의 정의, algebra.tex:17560–17584; Lemma 00LT, algebra.tex:17586–17632; Lemma 00LU, algebra.tex:17634–17669; Lemma 00LV, algebra.tex:17735–17753; Projective modules 절, Lemma 05CF, algebra.tex:18806–18855"
    checked: original
    note: "출처는 자유 분해를 하나 골라 모든 번호 i 의 Ext^i 를 정하고, 분해에 관계없다는 것(00LT)을 사슬 복합체의 호모토피(00LS)로 증명한다. 이 항목은 M 이 유한생성이고 i = 1 인 경우만 다루며, 분해 대신 유한한 기저가 있는 가군에서 M 으로 가는 전사 하나를 쓰고 두 올림의 차이를 샤누엘 보조정리의 (5)로 다룬다. 이 항목은 표시를 고르지 않고 표시마다 가군을 정한다. (5)는 00LU 의 앞의 여섯 항이고, (3)의 (iii)은 00LV 의 i = 1 인 경우이다. 05CF 의 (1)과 (3)이 같다는 것이 (6)의 (i)과 (ii)이고, 출처의 증명도 핵으로 가는 준동형의 류 하나가 0 이라는 것만 써서 사영임을 얻는다. 그 조건이 (6)의 (iii)이다."
  - ref: stacks-project-more-algebra
    loc: "Lemma 0AVE, more-algebra.tex:13752–13784; Lemma 0AVF, more-algebra.tex:13786–13851"
    checked: original
    note: "0AVE 는 모든 가군 M 에서 Ext¹ 이 0 인 것과 단사 가군인 것이 같다는 진술이다. 0AVF 의 (2)와 (3)이 같다는 것이 (8)의 (i)과 (iii)이고, 출처도 R/I 의 짧은 완전열로 증명한다. (8)의 (ii)는 0AVE 에서 M 을 유한생성 가군으로 좁히고 단사 가군 대신 바에르 조건으로 적은 것이고, 증명은 바에르 조건의 (1)과 (4)에서 바로 얻는다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8장 1절, Theorem 8.1.12, p.166–167; Theorem 8.1.13 과 그 뒤의 문장, p.167; Example 8.1.6, p.168; 표, p.169"
    checked: original
    note: "아벨군에서 자유 분해의 핵에서 나가는 준동형의 군을 자유 아벨군에서 온 것으로 나눈 몫으로 Ext 를 정한다. 이 항목은 유한생성 가군과 유한한 기저로 좁힌 대신 환을 넓혔다. 8.1.13 의 1 이 (4), 2 는 자유 아벨군에서 Ext 가 0 이라는 것, 3 은 (7)의 (i)에서 R 이 ℤ 인 경우이고, (7)의 (ii)의 세 값이 그 뒤의 문장과 표에 있다. Example 8.1.6 은 (7)의 (iii)처럼 유한생성 아벨군의 Ext 를 직합으로 나누어 계산한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $M_1$, $N$, $N_1$이 $R$-가군이며 $M$과 $M_1$은 [[generated-submodule|유한생성]]이라 하자. $N$과 $N_1$은 유한생성이 아니어도 된다. $R$-준동형, 동형사상, 항등함수 $i_M$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것, $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 짧은 완전열은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것, 여핵 $\operatorname{Coker}$는 [[snake-lemma|뱀 보조정리]]의 것, 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것이다. $\operatorname{ModHom}_R$과 $\varphi^*$, $\psi_*$는 [[module-of-homomorphisms|준동형의 가군]]의 것이고, $\operatorname{ModHom}_R$을 줄여 $\operatorname{ModHom}$으로 쓴다. 사영 가군과 올림은 [[finitely-generated-projective-module|유한생성 사영 가군]]의 것이다.

**유한 자유 표시.** $F$에 길이가 유한한 기저가 있는 짧은 완전열
$$
\varepsilon :\ 0 \to K \xrightarrow{\ j\ } F \xrightarrow{\ p\ } M \to 0
$$
을 $M$의 **유한 자유 표시**(finite free presentation)라 한다. $K$는 유한생성이 아니어도 된다. 따라서 유한 자유 표시가 있다고 해서 $M$이 [[finitely-presented-module|유한 표시 가군]]인 것은 아니다.

**표시마다의 Ext¹.** $\varepsilon$에 대하여
$$
\begin{aligned}
&\operatorname{Ext}_\varepsilon(N) = \operatorname{Coker} j^* \\
&\ = \operatorname{ModHom}(K, N)/\operatorname{Ran} j^*
\end{aligned}
$$
으로 쓴다. 여기서 $j^* : \operatorname{ModHom}(F, N) \to \operatorname{ModHom}(K, N)$은 $h$를 $h \circ j$로 보낸다. $f \in \operatorname{ModHom}(K, N)$의 류 $f + \operatorname{Ran} j^*$를 $[f]_\varepsilon$으로 쓴다.

아래에서 $\varepsilon : 0 \to K \xrightarrow{j} F \xrightarrow{p} M \to 0$은 $M$의, $\varepsilon_1 : 0 \to K_1 \xrightarrow{j_1} F_1 \xrightarrow{p_1} M_1 \to 0$은 $M_1$의 유한 자유 표시이고, $u : M \to M_1$과 $\psi : N \to N_1$은 $R$-준동형이다.

1. (표시와 류) $n \ge 0$이고 $x_1, \dots, x_n$이 $M$을 생성하면, $(r_1, \dots, r_n)$을 $\sum_{k=1}^{n} r_k x_k$로 보내는 $p : R^n \to M$과 그 핵의 포함 함수는 $M$의 유한 자유 표시를 이룬다. 거꾸로 유한 자유 표시가 있는 가군은 유한생성이다. $f, f' \in \operatorname{ModHom}(K, N)$이면 $[f]_\varepsilon = [f']_\varepsilon$인 것은 정확히 $f' - f = t \circ j$인 $R$-준동형 $t : F \to N$이 있을 때이다.
2. (첫째 자리)
   - (i) $R$-준동형
     $$
     u^*_{\varepsilon_1,\varepsilon} : \operatorname{Ext}_{\varepsilon_1}(N) \to \operatorname{Ext}_\varepsilon(N)
     $$
     으로서, $p_1 \circ h = u \circ p$인 모든 $R$-준동형 $h : F \to F_1$과 모든 $f \in \operatorname{ModHom}(K_1, N)$에서 $[f]_{\varepsilon_1}$을 $[f \circ h_K]_\varepsilon$으로 보내는 것이 정확히 하나 있다. $h_K : K \to K_1$은 $j_1 \circ h_K = h \circ j$인 하나뿐인 $R$-준동형([[schanuel-lemma|샤누엘 보조정리]]의 (5)의 (ii))이다. 이런 $h$는 늘 있다.
   - (ii) (계산 법칙) $(i_M)^*_{\varepsilon,\varepsilon}$은 항등함수이다. $u' : M_1 \to M_2$가 $R$-준동형이고 $\varepsilon_2$가 $M_2$의 유한 자유 표시이면 $(u' \circ u)^*_{\varepsilon_2,\varepsilon} = u^*_{\varepsilon_1,\varepsilon} \circ u'^*_{\varepsilon_2,\varepsilon_1}$이다. $v : M \to M_1$도 $R$-준동형이고 $r \in R$이면 $(ru + v)^*_{\varepsilon_1,\varepsilon} = r\,u^*_{\varepsilon_1,\varepsilon} + v^*_{\varepsilon_1,\varepsilon}$이다. $u$가 동형사상이면 $u^*_{\varepsilon_1,\varepsilon}$도 동형사상이다.
   - (iii) (비교 동형사상) $\varepsilon$, $\varepsilon'$, $\varepsilon''$이 모두 $M$의 유한 자유 표시이면
     $$
     (i_M)^*_{\varepsilon',\varepsilon} : \operatorname{Ext}_{\varepsilon'}(N) \to \operatorname{Ext}_\varepsilon(N)
     $$
     은 동형사상이고, $(i_M)^*_{\varepsilon',\varepsilon} \circ (i_M)^*_{\varepsilon'',\varepsilon'} = (i_M)^*_{\varepsilon'',\varepsilon}$이다.
3. (둘째 자리)
   - (i) $[f]_\varepsilon$을 $[\psi \circ f]_\varepsilon$으로 보내는 함수 $\operatorname{Ext}_\varepsilon(\psi) : \operatorname{Ext}_\varepsilon(N) \to \operatorname{Ext}_\varepsilon(N_1)$이 잘 정의되고 $R$-준동형이다. $\operatorname{Ext}_\varepsilon(i_N)$은 항등함수이고, $\psi' : N_1 \to N_2$와 $\chi : N \to N_1$이 $R$-준동형이고 $r \in R$이면 $\operatorname{Ext}_\varepsilon(\psi' \circ \psi) = \operatorname{Ext}_\varepsilon(\psi') \circ \operatorname{Ext}_\varepsilon(\psi)$, $\operatorname{Ext}_\varepsilon(r\psi + \chi) = r\operatorname{Ext}_\varepsilon(\psi) + \operatorname{Ext}_\varepsilon(\chi)$이다.
   - (ii) $\operatorname{Ext}_\varepsilon(\psi) \circ u^*_{\varepsilon_1,\varepsilon} = u^*_{\varepsilon_1,\varepsilon} \circ \operatorname{Ext}_{\varepsilon_1}(\psi)$이다.
   - (iii) (스칼라) $r \in R$이고 $rM = \{0_M\}$이거나 $rN = \{0_N\}$이면 $r\operatorname{Ext}_\varepsilon(N) = \{0\}$이다.

**$\operatorname{Ext}^1_R(M, N)$이라는 글자.** (2)의 (iii)에 의해 $M$의 유한 자유 표시들에서 얻는 $\operatorname{Ext}_\varepsilon(N)$은 모두 서로 동형이다. 가군에 관한 말 가운데 "영가군이다", "$P$와 동형이다"처럼 서로 동형인 가군에서 함께 참이거나 함께 거짓인 것을, 모든 유한 자유 표시 $\varepsilon$에서 $\operatorname{Ext}_\varepsilon(N)$이 만족한다는 뜻으로 "$\operatorname{Ext}^1_R(M, N)$이 만족한다"고 적는다. 표시 하나에서 확인하면 충분하다. 이 글자는 이런 말 안에서만 쓰고, 가군 하나를 가리키는 이름으로 쓰지 않는다. 원소나 준동형을 말할 때는 표시를 밝혀 $\operatorname{Ext}_\varepsilon(N)$으로 쓴다.

4. (유한 직합) $n \ge 0$이고 $\iota_k$와 $\operatorname{pr}_k$는 [[direct-sum-of-modules|가군의 유한 직합]]의 포함과 사영이다.
   - (i) $N_1, \dots, N_n$이 $R$-가군의 열이면, $t$를 $k$번째 성분이 $\operatorname{Ext}_\varepsilon(\operatorname{pr}_k)(t)$인 원소로 보내는 함수 $\operatorname{Ext}_\varepsilon(\bigoplus_{k=1}^{n} N_k) \to \bigoplus_{k=1}^{n} \operatorname{Ext}_\varepsilon(N_k)$는 동형사상이다.
   - (ii) $M_1, \dots, M_n$이 유한생성 $R$-가군의 열이고, $\varepsilon$이 $\bigoplus_{k=1}^{n} M_k$의, $\varepsilon_k$가 $M_k$의 유한 자유 표시이면, $t$를 $k$번째 성분이 $(\iota_k)^*_{\varepsilon,\varepsilon_k}(t)$인 원소로 보내는 함수 $\operatorname{Ext}_\varepsilon(N) \to \bigoplus_{k=1}^{n} \operatorname{Ext}_{\varepsilon_k}(N)$은 동형사상이다.
5. (여섯 항의 완전열) $0 \to N' \xrightarrow{\varphi} N \xrightarrow{\psi} N'' \to 0$이 $R$-가군의 짧은 완전열이라 하자.
   - (i) (연결 준동형) $g \in \operatorname{ModHom}(M, N'')$이면
     $$
     \begin{aligned}
     \psi \circ h &= g \circ p, \\
     \varphi \circ f &= h \circ j
     \end{aligned}
     $$
     인 $R$-준동형 $h : F \to N$과 $f : K \to N'$이 있다. $[f]_\varepsilon \in \operatorname{Ext}_\varepsilon(N')$은 이런 모든 쌍 $(h, f)$에서 같고, $g$를 이 값으로 보내는 함수 $\delta_\varepsilon : \operatorname{ModHom}(M, N'') \to \operatorname{Ext}_\varepsilon(N')$은 $R$-준동형이다.
   - (ii) 다음 열은 완전하다.
     $$
     \begin{aligned}
     0 &\to \operatorname{ModHom}(M, N') \\
     &\xrightarrow{\varphi_*} \operatorname{ModHom}(M, N) \\
     &\xrightarrow{\psi_*} \operatorname{ModHom}(M, N'') \\
     &\xrightarrow{\ \delta_\varepsilon\ } \operatorname{Ext}_\varepsilon(N') \\
     &\xrightarrow{\operatorname{Ext}_\varepsilon(\varphi)} \operatorname{Ext}_\varepsilon(N) \\
     &\xrightarrow{\operatorname{Ext}_\varepsilon(\psi)} \operatorname{Ext}_\varepsilon(N'')
     \end{aligned}
     $$
     $K$가 사영 가군이면 $\operatorname{Ext}_\varepsilon(\psi)$는 전사이다.
   - (iii) (자연성) $u : M \to M_1$이 $R$-준동형이면 모든 $g \in \operatorname{ModHom}(M_1, N'')$에서 $\delta_\varepsilon(g \circ u) = u^*_{\varepsilon_1,\varepsilon}(\delta_{\varepsilon_1}(g))$이다.
6. (사영 가군) 다음 셋은 서로 같다.
   - (i) $M$은 사영 가군이다.
   - (ii) 모든 $R$-가군 $N$에서 $\operatorname{Ext}^1_R(M, N)$은 영가군이다.
   - (iii) $\operatorname{Ext}_\varepsilon(K)$에서 $[i_K]_\varepsilon = 0$이다.
7. (순환 가군과 유한생성 아벨군) $\operatorname{Ann}_R(a) = \{r \in R : ra = 0\}$은 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것, $\mathbb{Z}_n$은 [[integers-modulo-n|법 n의 정수]], $\gcd$는 [[greatest-common-divisor|최대공약수]]이다. 아벨군은 $\mathbb{Z}$-가군으로 본다.
   - (i) $a \in R$이고 $N_a$가 모든 $r \in \operatorname{Ann}_R(a)$에서 $ry = 0_N$인 $y \in N$ 전체이면, $aN = \{ay : y \in N\}$은 $N_a$의 부분가군이고 $\operatorname{Ext}^1_R(R/aR, N) \cong N_a/aN$이다. 특히 $ra = 0$인 $r \in R$이 $0$뿐이면 $\operatorname{Ext}^1_R(R/aR, N) \cong N/aN$이다.
   - (ii) $m$, $n$이 자연수이면
     $$
     \begin{aligned}
     \operatorname{Ext}^1_{\mathbb{Z}}(\mathbb{Z}_m, \mathbb{Z}) &\cong \mathbb{Z}_m, \\
     \operatorname{Ext}^1_{\mathbb{Z}}(\mathbb{Z}_m, \mathbb{Z}_n) &\cong \mathbb{Z}_{\gcd(m, n)}
     \end{aligned}
     $$
     이고, 모든 아벨군 $N$에서 $\operatorname{Ext}^1_{\mathbb{Z}}(\mathbb{Z}, N)$은 영가군이다.
   - (iii) $G$가 [[finitely-generated-abelian-group|유한생성 아벨군]]이고 $k, r \ge 0$과 자연수의 열 $d_1, \dots, d_k$에 대하여 $G \cong \mathbb{Z}_{d_1} \oplus \cdots \oplus \mathbb{Z}_{d_k} \oplus \mathbb{Z}^r$이면, 모든 아벨군 $N$에서 $\operatorname{Ext}^1_{\mathbb{Z}}(G, N) \cong \bigoplus_{i=1}^{k} N/d_iN$이다. 특히 $\operatorname{Ext}^1_{\mathbb{Z}}(G, \mathbb{Z}) \cong G_{\mathrm{tor}}$이다.
8. (바에르 조건) $E$가 $R$-가군이면 다음 셋은 서로 같다. 바에르 조건은 [[baer-condition|바에르 조건과 준동형의 확장]]의 것이다.
   - (i) $E$는 바에르 조건을 만족한다.
   - (ii) 모든 유한생성 $R$-가군 $L$에서 $\operatorname{Ext}^1_R(L, E)$는 영가군이다.
   - (iii) $R$의 모든 [[ideal|아이디얼]] $I$에서 $\operatorname{Ext}^1_R(R/I, E)$는 영가군이다.

   특히 유한생성 아벨군 $G$에서 $\operatorname{Ext}^1_{\mathbb{Z}}(G, \mathbb{Q})$와 $\operatorname{Ext}^1_{\mathbb{Z}}(G, \mathbb{Q}/\mathbb{Z})$는 영가군이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, let $M$, $M_1$, $N$, $N_1$ be $R$-modules, and suppose $M$ and $M_1$ are finitely generated. $N$ and $N_1$ need not be finitely generated. $R$-homomorphisms, isomorphisms and the identity function $i_M$ are those of module homomorphisms, $\operatorname{Ker}$ and $\operatorname{Ran}$ are those of the kernel and image of a module homomorphism, short exact sequences are those of exact sequences of modules, the cokernel $\operatorname{Coker}$ is that of the snake lemma, and bases are those of linear independence and bases of modules. $\operatorname{ModHom}_R$, $\varphi^*$ and $\psi_*$ are those of the module of homomorphisms, and $\operatorname{ModHom}_R$ is abbreviated to $\operatorname{ModHom}$. Projective modules and lifts are those of finitely generated projective modules.

**Finite free presentations.** A short exact sequence
$$
\varepsilon :\ 0 \to K \xrightarrow{\ j\ } F \xrightarrow{\ p\ } M \to 0
$$
in which $F$ has a basis of finite length is called a **finite free presentation** of $M$. $K$ need not be finitely generated. Hence having a finite free presentation does not make $M$ a finitely presented module.

**Ext¹ for each presentation.** For $\varepsilon$ we write
$$
\begin{aligned}
&\operatorname{Ext}_\varepsilon(N) = \operatorname{Coker} j^* \\
&\ = \operatorname{ModHom}(K, N)/\operatorname{Ran} j^*.
\end{aligned}
$$
Here $j^* : \operatorname{ModHom}(F, N) \to \operatorname{ModHom}(K, N)$ sends $h$ to $h \circ j$. The class $f + \operatorname{Ran} j^*$ of $f \in \operatorname{ModHom}(K, N)$ is written $[f]_\varepsilon$.

Below, $\varepsilon : 0 \to K \xrightarrow{j} F \xrightarrow{p} M \to 0$ is a finite free presentation of $M$, $\varepsilon_1 : 0 \to K_1 \xrightarrow{j_1} F_1 \xrightarrow{p_1} M_1 \to 0$ one of $M_1$, and $u : M \to M_1$ and $\psi : N \to N_1$ are $R$-homomorphisms.

1. (Presentations and classes) If $n \ge 0$ and $x_1, \dots, x_n$ generate $M$, then $p : R^n \to M$ sending $(r_1, \dots, r_n)$ to $\sum_{k=1}^{n} r_k x_k$, together with the inclusion function of its kernel, forms a finite free presentation of $M$. Conversely, a module with a finite free presentation is finitely generated. For $f, f' \in \operatorname{ModHom}(K, N)$, $[f]_\varepsilon = [f']_\varepsilon$ if and only if there is an $R$-homomorphism $t : F \to N$ with $f' - f = t \circ j$.
2. (The first argument)
   - (i) There is exactly one $R$-homomorphism
     $$
     u^*_{\varepsilon_1,\varepsilon} : \operatorname{Ext}_{\varepsilon_1}(N) \to \operatorname{Ext}_\varepsilon(N)
     $$
     that sends $[f]_{\varepsilon_1}$ to $[f \circ h_K]_\varepsilon$ for every $R$-homomorphism $h : F \to F_1$ with $p_1 \circ h = u \circ p$ and every $f \in \operatorname{ModHom}(K_1, N)$. Here $h_K : K \to K_1$ is the unique $R$-homomorphism with $j_1 \circ h_K = h \circ j$ (Schanuel's lemma, (5)(ii)). Such an $h$ always exists.
   - (ii) (Rules) $(i_M)^*_{\varepsilon,\varepsilon}$ is the identity function. If $u' : M_1 \to M_2$ is an $R$-homomorphism and $\varepsilon_2$ is a finite free presentation of $M_2$, then $(u' \circ u)^*_{\varepsilon_2,\varepsilon} = u^*_{\varepsilon_1,\varepsilon} \circ u'^*_{\varepsilon_2,\varepsilon_1}$. If $v : M \to M_1$ is also an $R$-homomorphism and $r \in R$, then $(ru + v)^*_{\varepsilon_1,\varepsilon} = r\,u^*_{\varepsilon_1,\varepsilon} + v^*_{\varepsilon_1,\varepsilon}$. If $u$ is an isomorphism, so is $u^*_{\varepsilon_1,\varepsilon}$.
   - (iii) (Comparison isomorphisms) If $\varepsilon$, $\varepsilon'$, $\varepsilon''$ are all finite free presentations of $M$, then
     $$
     (i_M)^*_{\varepsilon',\varepsilon} : \operatorname{Ext}_{\varepsilon'}(N) \to \operatorname{Ext}_\varepsilon(N)
     $$
     is an isomorphism, and $(i_M)^*_{\varepsilon',\varepsilon} \circ (i_M)^*_{\varepsilon'',\varepsilon'} = (i_M)^*_{\varepsilon'',\varepsilon}$.
3. (The second argument)
   - (i) The function $\operatorname{Ext}_\varepsilon(\psi) : \operatorname{Ext}_\varepsilon(N) \to \operatorname{Ext}_\varepsilon(N_1)$ sending $[f]_\varepsilon$ to $[\psi \circ f]_\varepsilon$ is well defined and is an $R$-homomorphism. $\operatorname{Ext}_\varepsilon(i_N)$ is the identity function, and if $\psi' : N_1 \to N_2$ and $\chi : N \to N_1$ are $R$-homomorphisms and $r \in R$, then $\operatorname{Ext}_\varepsilon(\psi' \circ \psi) = \operatorname{Ext}_\varepsilon(\psi') \circ \operatorname{Ext}_\varepsilon(\psi)$ and $\operatorname{Ext}_\varepsilon(r\psi + \chi) = r\operatorname{Ext}_\varepsilon(\psi) + \operatorname{Ext}_\varepsilon(\chi)$.
   - (ii) $\operatorname{Ext}_\varepsilon(\psi) \circ u^*_{\varepsilon_1,\varepsilon} = u^*_{\varepsilon_1,\varepsilon} \circ \operatorname{Ext}_{\varepsilon_1}(\psi)$.
   - (iii) (Scalars) If $r \in R$ and $rM = \{0_M\}$ or $rN = \{0_N\}$, then $r\operatorname{Ext}_\varepsilon(N) = \{0\}$.

**The expression $\operatorname{Ext}^1_R(M, N)$.** By (2)(iii), the modules $\operatorname{Ext}_\varepsilon(N)$ obtained from the finite free presentations of $M$ are all isomorphic to one another. For a statement about modules, such as "is a zero module" or "is isomorphic to $P$", that is true for both or false for both of any two isomorphic modules, we write "$\operatorname{Ext}^1_R(M, N)$ satisfies it" to mean that $\operatorname{Ext}_\varepsilon(N)$ satisfies it for every finite free presentation $\varepsilon$. It suffices to check one presentation. We use this expression only inside such statements, and not as the name of a single module. When we speak of elements or homomorphisms, we specify the presentation and write $\operatorname{Ext}_\varepsilon(N)$.

4. (Finite direct sums) Let $n \ge 0$, and let $\iota_k$ and $\operatorname{pr}_k$ be the inclusions and projections of the finite direct sum of modules.
   - (i) If $N_1, \dots, N_n$ is a sequence of $R$-modules, then the function $\operatorname{Ext}_\varepsilon(\bigoplus_{k=1}^{n} N_k) \to \bigoplus_{k=1}^{n} \operatorname{Ext}_\varepsilon(N_k)$ sending $t$ to the element whose $k$-th component is $\operatorname{Ext}_\varepsilon(\operatorname{pr}_k)(t)$ is an isomorphism.
   - (ii) If $M_1, \dots, M_n$ is a sequence of finitely generated $R$-modules, $\varepsilon$ is a finite free presentation of $\bigoplus_{k=1}^{n} M_k$ and $\varepsilon_k$ is one of $M_k$, then the function $\operatorname{Ext}_\varepsilon(N) \to \bigoplus_{k=1}^{n} \operatorname{Ext}_{\varepsilon_k}(N)$ sending $t$ to the element whose $k$-th component is $(\iota_k)^*_{\varepsilon,\varepsilon_k}(t)$ is an isomorphism.
5. (The six-term exact sequence) Let $0 \to N' \xrightarrow{\varphi} N \xrightarrow{\psi} N'' \to 0$ be a short exact sequence of $R$-modules.
   - (i) (The connecting homomorphism) If $g \in \operatorname{ModHom}(M, N'')$, there are $R$-homomorphisms $h : F \to N$ and $f : K \to N'$ with
     $$
     \begin{aligned}
     \psi \circ h &= g \circ p, \\
     \varphi \circ f &= h \circ j.
     \end{aligned}
     $$
     The class $[f]_\varepsilon \in \operatorname{Ext}_\varepsilon(N')$ is the same for all such pairs $(h, f)$, and the function $\delta_\varepsilon : \operatorname{ModHom}(M, N'') \to \operatorname{Ext}_\varepsilon(N')$ sending $g$ to this value is an $R$-homomorphism.
   - (ii) The following sequence is exact.
     $$
     \begin{aligned}
     0 &\to \operatorname{ModHom}(M, N') \\
     &\xrightarrow{\varphi_*} \operatorname{ModHom}(M, N) \\
     &\xrightarrow{\psi_*} \operatorname{ModHom}(M, N'') \\
     &\xrightarrow{\ \delta_\varepsilon\ } \operatorname{Ext}_\varepsilon(N') \\
     &\xrightarrow{\operatorname{Ext}_\varepsilon(\varphi)} \operatorname{Ext}_\varepsilon(N) \\
     &\xrightarrow{\operatorname{Ext}_\varepsilon(\psi)} \operatorname{Ext}_\varepsilon(N'')
     \end{aligned}
     $$
     If $K$ is projective, then $\operatorname{Ext}_\varepsilon(\psi)$ is surjective.
   - (iii) (Naturality) If $u : M \to M_1$ is an $R$-homomorphism, then $\delta_\varepsilon(g \circ u) = u^*_{\varepsilon_1,\varepsilon}(\delta_{\varepsilon_1}(g))$ for all $g \in \operatorname{ModHom}(M_1, N'')$.
6. (Projective modules) The following three are equivalent.
   - (i) $M$ is projective.
   - (ii) $\operatorname{Ext}^1_R(M, N)$ is a zero module for every $R$-module $N$.
   - (iii) $[i_K]_\varepsilon = 0$ in $\operatorname{Ext}_\varepsilon(K)$.
7. (Cyclic modules and finitely generated abelian groups) $\operatorname{Ann}_R(a) = \{r \in R : ra = 0\}$ is that of cyclic modules and annihilators, $\mathbb{Z}_n$ is the integers modulo $n$, and $\gcd$ is the greatest common divisor. Abelian groups are regarded as $\mathbb{Z}$-modules.
   - (i) If $a \in R$ and $N_a$ is the set of all $y \in N$ with $ry = 0_N$ for all $r \in \operatorname{Ann}_R(a)$, then $aN = \{ay : y \in N\}$ is a submodule of $N_a$ and $\operatorname{Ext}^1_R(R/aR, N) \cong N_a/aN$. In particular, if $0$ is the only $r \in R$ with $ra = 0$, then $\operatorname{Ext}^1_R(R/aR, N) \cong N/aN$.
   - (ii) If $m$, $n$ are natural numbers, then
     $$
     \begin{aligned}
     \operatorname{Ext}^1_{\mathbb{Z}}(\mathbb{Z}_m, \mathbb{Z}) &\cong \mathbb{Z}_m, \\
     \operatorname{Ext}^1_{\mathbb{Z}}(\mathbb{Z}_m, \mathbb{Z}_n) &\cong \mathbb{Z}_{\gcd(m, n)},
     \end{aligned}
     $$
     and $\operatorname{Ext}^1_{\mathbb{Z}}(\mathbb{Z}, N)$ is a zero module for every abelian group $N$.
   - (iii) If $G$ is a finitely generated abelian group and $G \cong \mathbb{Z}_{d_1} \oplus \cdots \oplus \mathbb{Z}_{d_k} \oplus \mathbb{Z}^r$ for some $k, r \ge 0$ and a sequence of natural numbers $d_1, \dots, d_k$, then $\operatorname{Ext}^1_{\mathbb{Z}}(G, N) \cong \bigoplus_{i=1}^{k} N/d_iN$ for every abelian group $N$. In particular $\operatorname{Ext}^1_{\mathbb{Z}}(G, \mathbb{Z}) \cong G_{\mathrm{tor}}$.
8. (Baer's condition) For an $R$-module $E$ the following three are equivalent. Baer's condition is that of Baer's condition and extension of homomorphisms.
   - (i) $E$ satisfies Baer's condition.
   - (ii) $\operatorname{Ext}^1_R(L, E)$ is a zero module for every finitely generated $R$-module $L$.
   - (iii) $\operatorname{Ext}^1_R(R/I, E)$ is a zero module for every ideal $I$ of $R$.

   In particular, for a finitely generated abelian group $G$, $\operatorname{Ext}^1_{\mathbb{Z}}(G, \mathbb{Q})$ and $\operatorname{Ext}^1_{\mathbb{Z}}(G, \mathbb{Q}/\mathbb{Z})$ are zero modules.
:::

## 직관

$F$의 부분가군 $K$에서 $N$으로 가는 준동형이 있을 때 그것을 $F$ 전체로 넓힐 수 있을까요? $K = 2\mathbb{Z} \subseteq \mathbb{Z}$이고 $f : 2\mathbb{Z} \to \mathbb{Z}$가 $2$를 $1$로 보내면 넓힐 수 없습니다. $1$이 갈 곳은 두 배해서 $1$이 되는 정수여야 하기 때문입니다. 넓혀지는 준동형을 모두 $0$으로 보고 남은 것을 모으면 넓히지 못하는 정도를 재는 가군이 됩니다. 이것이 $\operatorname{Ext}_\varepsilon(N)$입니다.

Tor₁과 견주어 보면 모양이 짝을 이룹니다. 텐서곱에서는 $K \otimes_R N \to F \otimes_R N$의 핵을 보았고, 여기서는 화살표가 뒤집힌 $\operatorname{ModHom}(F, N) \to \operatorname{ModHom}(K, N)$의 여핵을 봅니다. [[left-exactness-of-hom|준동형 가군의 왼쪽 완전성]]에서 오른쪽 끝의 전사가 깨지던 자리가 바로 여기입니다.

$M$을 $F$의 몫으로 적는 방법은 여러 가지입니다. $F$와 $F'$에 유한한 기저가 있으면 $M$의 항등함수를 $F \to F'$으로 올릴 수 있습니다. 올림은 여러 개이지만 두 올림의 차이는 $K'$으로 들어가는 준동형 $t : F \to K'$이고, $f \circ t$는 $F$ 전체에서 정해진 준동형이므로 몫에서 $0$이 됩니다. 그래서 어느 올림으로 옮겨도 같은 류가 나옵니다.

$M$이 유한생성이어도 생성원의 열은 하나로 정해져 있지 않습니다. 이 항목은 표시 하나를 골라 $\operatorname{Ext}^1_R(M, N)$이라는 이름을 붙이는 대신, 표시마다 가군을 두고 그 사이를 잇는 동형사상을 함께 적습니다. 영가군인지, 원소가 몇 개인지 같은 물음에는 어느 표시를 써도 답이 같습니다. 원소를 말할 때는 표시를 밝혀야 하고, 표시를 바꾸면 비교 동형사상으로 옮겨 읽어야 합니다.

두 자리의 구실은 다릅니다. $\operatorname{Ext}^1_{\mathbb{Z}}(\mathbb{Z}, \mathbb{Z}_m)$은 영가군이지만 $\operatorname{Ext}^1_{\mathbb{Z}}(\mathbb{Z}_m, \mathbb{Z})$는 $\mathbb{Z}_m$과 동형입니다. 첫째 자리에서 늘 $0$이 되는 것은 사영 가군이고, 둘째 자리에서 늘 $0$이 되는 것은 바에르 조건을 만족하는 가군입니다. 앞에서 따로 본 두 성질이 (6)과 (8)에서 한 가군의 두 자리로 모입니다.

## 증명

:::idea
샤누엘 보조정리의 (5)로 두 표시 사이의 올림과 그 차이를 다루면 (2)가 나온다. (5)는 $\operatorname{ModHom}(F, -)$에서 $\operatorname{ModHom}(K, -)$로 가는 그림에 뱀 보조정리를 쓴 것이다. 나머지는 $[f]_\varepsilon = 0$이 "$f$가 $F$를 거쳐 넓혀진다"는 말이라는 것에서 나온다.
:::

:::hint
$h$와 $g$가 같은 $u$의 두 올림이면 $h - g$의 값은 모두 $K_1$의 상에 든다. $f \circ h_K - f \circ g_K$는 어떤 준동형을 $K$로 제한한 것인가?
:::

:::hint
$[i_K]_\varepsilon = 0$이면 $t \circ j = i_K$인 $t : F \to K$가 있다. 이것은 짧은 완전열 $\varepsilon$에 대해 무엇을 말하는가?
:::

:::proof
$F$에는 길이가 유한한 기저가 있으므로 유한생성 사영 가군의 (3)에 의해 $F$는 사영 가군이다. $j^*$는 준동형의 가군의 (2)의 (i)에 의해 $R$-준동형이므로 $\operatorname{Ran} j^*$는 부분가군이고 $\operatorname{Ext}_\varepsilon(N)$은 $R$-가군이다.

**(1)** $p$는 [[direct-sum-of-modules|가군의 유한 직합]]의 (5)의 (i)에 의해 $R$-준동형이고, $x_1, \dots, x_n$이 $M$을 생성하므로 전사이다. 가군의 완전열과 짧은 완전열의 (4)의 (ii)에 의해 핵의 포함 함수와 함께 짧은 완전열을 이룬다. 거꾸로 $b_1, \dots, b_n$이 $F$의 기저이면 $p$가 전사이므로 $p(b_1), \dots, p(b_n)$이 $M$을 생성한다. 마지막 문장은 [[quotient-module|몫가군]]의 (2)이다.

**(2)** (i) $F$가 사영 가군이므로 샤누엘 보조정리의 (5)의 (i)에 의해 $p_1 \circ h = u \circ p$인 $h$가 있다. 이런 $h$를 하나 놓고 보자. $f, f' \in \operatorname{ModHom}(K_1, N)$이고 $f' - f = t \circ j_1$이면
$$
\begin{aligned}
f' \circ h_K - f \circ h_K &= t \circ j_1 \circ h_K \\
&= (t \circ h) \circ j
\end{aligned}
$$
이므로 $[f \circ h_K]_\varepsilon = [f' \circ h_K]_\varepsilon$이다. 따라서 $[f]_{\varepsilon_1}$을 $[f \circ h_K]_\varepsilon$으로 보내는 함수가 잘 정의되고, $(h_K)^*$가 $R$-준동형이므로 이 함수도 $R$-준동형이다.

$g : F \to F_1$도 $p_1 \circ g = u \circ p$를 만족하면, 샤누엘 보조정리의 (5)의 (iii)에 의해 모든 $a \in K$에서 $h_K(a) - g_K(a) = t(j(a))$인 $R$-준동형 $t : F \to K_1$이 있다. $f \in \operatorname{ModHom}(K_1, N)$이면 $f \circ h_K - f \circ g_K = (f \circ t) \circ j$이므로 $[f \circ h_K]_\varepsilon = [f \circ g_K]_\varepsilon$이다. 따라서 앞의 함수는 $h$에 관계없고, 이것이 조건을 만족하는 하나뿐인 함수이다.

(ii) $u = i_M$, $\varepsilon_1 = \varepsilon$이면 $h = i_F$로 두어 $h_K = i_K$를 얻는다. $h$가 $u$에 대한, $h'$이 $u'$에 대한 (i)의 조건을 만족하면 $p_2 \circ h' \circ h = u' \circ p_1 \circ h = u' \circ u \circ p$이고 $j_2 \circ h'_K \circ h_K = h' \circ j_1 \circ h_K = h' \circ h \circ j$이므로 $h' \circ h$는 $u' \circ u$에 대한 조건을 만족하고 $(h' \circ h)_K = h'_K \circ h_K$이다. 따라서 둘째 식의 양쪽은 모두 $[f]_{\varepsilon_2}$를 $[f \circ h'_K \circ h_K]_\varepsilon$으로 보낸다. $g$가 $v$에 대한 조건을 만족하면 $rh + g$는 $ru + v$에 대한 조건을 만족하고 $(rh + g)_K = rh_K + g_K$이며 $f \circ (rh_K + g_K) = r(f \circ h_K) + f \circ g_K$이므로 셋째 식이 나온다. $u$가 동형사상이면 앞의 두 문장에 의해 $(u^{-1})^*_{\varepsilon,\varepsilon_1}$이 $u^*_{\varepsilon_1,\varepsilon}$의 역함수이다.

(iii) $i_M$은 동형사상이고 $i_M \circ i_M = i_M$이므로 (ii)이다.

**(3)** (i) $f' - f = t \circ j$이면 $\psi \circ f' - \psi \circ f = (\psi \circ t) \circ j$이므로 함수가 잘 정의된다. 나머지는 준동형의 가군의 (2)를 류로 옮긴 것이다. (ii) $h$가 $u$에 대한 (2)의 (i)의 조건을 만족하면 양쪽은 모두 $[f]_{\varepsilon_1}$을 $[\psi \circ f \circ h_K]_\varepsilon$으로 보낸다.

(iii) $rM = \{0_M\}$이면 $ri_M$은 영 준동형이다. (2)의 (ii)에서 $v$를 영 준동형 $0$으로 두면 $(ri_M)^*_{\varepsilon,\varepsilon} = r(i_M)^*_{\varepsilon,\varepsilon}$이다. 영 준동형 $0 : M \to M$의 올림으로 $h = 0$을 쓰면 $h_K = 0$이고, 이것이 주는 함수는 영 준동형이기 때문이다. 같은 까닭으로 왼쪽도 영 준동형이고, 오른쪽은 $\operatorname{Ext}_\varepsilon(N)$의 원소를 $r$배하는 함수이다. $rN = \{0_N\}$이면 $r[f]_\varepsilon = [rf]_\varepsilon$이고 $rf$는 영 준동형이다.

**(4)** (i) $P = \bigoplus_{k=1}^{n} N_k$라 하자. 가군의 유한 직합의 (4)에 의해 $\operatorname{pr}_k \circ \iota_k$는 항등함수이고 $m \ne k$이면 $\operatorname{pr}_m \circ \iota_k$는 영 준동형이며 $\sum_{k=1}^{n} \iota_k \circ \operatorname{pr}_k = i_P$이다. (3)의 (i)에 의해 $\operatorname{Ext}_\varepsilon(-)$는 합성과 합, 항등함수, 영 준동형을 지킨다. 따라서 $(t_k)$를 $\sum_{k=1}^{n} \operatorname{Ext}_\varepsilon(\iota_k)(t_k)$로 보내는 $R$-준동형이 진술의 함수의 역함수이다. $n = 0$이면 양쪽이 모두 영가군이다.

(ii) $P = \bigoplus_{k=1}^{n} M_k$라 하자. (2)의 (ii)에 의해
$$
\begin{aligned}
(\iota_k)^*_{\varepsilon,\varepsilon_k} \circ (\operatorname{pr}_m)^*_{\varepsilon_m,\varepsilon} &= (\operatorname{pr}_m \circ \iota_k)^*_{\varepsilon_m,\varepsilon_k}, \\
\sum_{k=1}^{n} (\operatorname{pr}_k)^*_{\varepsilon_k,\varepsilon} \circ (\iota_k)^*_{\varepsilon,\varepsilon_k} &= (i_P)^*_{\varepsilon,\varepsilon}
\end{aligned}
$$
이다. 첫째 식의 오른쪽은 $m = k$이면 항등함수, $m \ne k$이면 영 준동형이다. 따라서 $(t_k)$를 $\sum_{k=1}^{n} (\operatorname{pr}_k)^*_{\varepsilon_k,\varepsilon}(t_k)$로 보내는 $R$-준동형이 역함수이다. $n = 0$이면 $P$는 영가군이고 $i_P$가 영 준동형이므로 $\operatorname{Ext}_\varepsilon(N)$의 항등함수가 영 준동형이고, 양쪽이 모두 영가군이다.

**(5)** 다음 두 행을 생각한다.
$$
\begin{aligned}
0 &\to \operatorname{ModHom}(F, N') \\
&\xrightarrow{\varphi_*} \operatorname{ModHom}(F, N) \\
&\xrightarrow{\psi_*} \operatorname{ModHom}(F, N'') \to 0, \\
0 &\to \operatorname{ModHom}(K, N') \\
&\xrightarrow{\varphi_*} \operatorname{ModHom}(K, N) \\
&\xrightarrow{\psi_*} \operatorname{ModHom}(K, N'')
\end{aligned}
$$
첫 행은 유한생성 사영 가군의 (6)의 (iii)에 의해, 둘째 행은 [[left-exactness-of-hom|준동형 가군의 왼쪽 완전성]]의 (2)에 의해 완전하다. 첫 행에서 둘째 행으로 가는 세로 준동형으로 $N'$, $N$, $N''$에서의 $j^*$를 쓰고 차례로 $\alpha$, $\beta$, $\gamma$라 하면, 준동형의 가군의 (2)의 (i)에 의해 두 네모가 가환이므로 이것은 뱀 그림이다. 여핵은 차례로 $\operatorname{Ext}_\varepsilon(N')$, $\operatorname{Ext}_\varepsilon(N)$, $\operatorname{Ext}_\varepsilon(N'')$이고, 여핵 사이에 유도한 사상은 $\operatorname{Ext}_\varepsilon(\varphi)$와 $\operatorname{Ext}_\varepsilon(\psi)$이다.

준동형 가군의 왼쪽 완전성의 (1)을 $K \xrightarrow{j} F \xrightarrow{p} M \to 0$에 쓰면 $p^*$는 단사이고 $\operatorname{Ran} p^* = \operatorname{Ker} j^*$이다. 따라서 $p^*$는 $\operatorname{ModHom}(M, N')$, $\operatorname{ModHom}(M, N)$, $\operatorname{ModHom}(M, N'')$에서 $\operatorname{Ker} \alpha$, $\operatorname{Ker} \beta$, $\operatorname{Ker} \gamma$로의 동형사상을 주고, $p^* \circ \varphi_* = \varphi_* \circ p^*$, $p^* \circ \psi_* = \psi_* \circ p^*$이다.

(i) $g \in \operatorname{ModHom}(M, N'')$이면 $g \circ p \in \operatorname{Ker} \gamma$이고, 뱀 보조정리의 (3)의 $\delta$-쌍은 정확히 $\psi \circ h = g \circ p$, $h \circ j = \varphi \circ f$인 $(h, f)$이다. 뱀 준동형을 $\delta$라 하면 (3)의 (i)–(iii)에 의해 이런 쌍이 있고 $[f]_\varepsilon = \delta(g \circ p)$는 쌍에 관계없다. 따라서 $\delta_\varepsilon = \delta \circ p^*$이고 이것은 $R$-준동형이다.

(ii) 뱀 보조정리의 (4)의 완전열에서 첫 행의 $\varphi_*$가 단사이므로 그 (5)에 의해 왼쪽 끝에 $0$을 붙여도 완전하다. 앞의 세 핵을 $p^*$로 $\operatorname{ModHom}(M, -)$로 바꾸면 진술의 완전열이다. $K$가 사영 가군이면 유한생성 사영 가군의 (6)의 (i)에 의해 둘째 행의 $\psi_*$가 전사이고, 뱀 보조정리의 (5)에 의해 $\operatorname{Ext}_\varepsilon(\psi)$도 전사이다.

(iii) $(h, f)$가 $\varepsilon_1$과 $g$에 대한 (i)의 쌍이고 $l : F \to F_1$이 $p_1 \circ l = u \circ p$인 $R$-준동형이라 하자. $\psi \circ h \circ l = g \circ p_1 \circ l = (g \circ u) \circ p$이고 $\varphi \circ f \circ l_K = h \circ j_1 \circ l_K = (h \circ l) \circ j$이므로 $(h \circ l, f \circ l_K)$는 $\varepsilon$과 $g \circ u$에 대한 쌍이다. 따라서 $\delta_\varepsilon(g \circ u) = [f \circ l_K]_\varepsilon = u^*_{\varepsilon_1,\varepsilon}([f]_{\varepsilon_1})$이다.

**(6)** (i)이면 (ii): $M$이 사영 가군이면 유한생성 사영 가군의 (5)의 (ii)에 의해 $\varepsilon$은 갈라지고, [[split-exact-sequence|갈라지는 짧은 완전열]]의 (1)의 (ii)에 의해 $t \circ j = i_K$인 $R$-준동형 $t : F \to K$가 있다. 모든 $f \in \operatorname{ModHom}(K, N)$은 $f = (f \circ t) \circ j$이므로 $\operatorname{Ext}_\varepsilon(N)$은 영가군이다. (ii)이면 (iii): $N = K$로 둔다. (iii)이면 (i): (1)에 의해 $i_K = t \circ j$인 $R$-준동형 $t : F \to K$가 있으므로 갈라지는 짧은 완전열의 (1)에 의해 $F \cong K \oplus M$이다. $F$가 사영 가군이므로 유한생성 사영 가군의 (2)와 (4)의 (i)에 의해 $M$도 사영 가군이다.

**(7)** (i) $A = \operatorname{Ann}_R(a)$라 하자. $r \in A$이면 $r(ay) = (ra)y = 0_N$이므로 $aN \subseteq N_a$이고, $aN$은 $y$를 $ay$로 보내는 $R$-준동형 $N \to N$의 상이므로 부분가군이다. 포함 함수 $j : aR \to R$과 표준 준동형 $R \to R/aR$은 $R/aR$의 유한 자유 표시 $\varepsilon$을 이룬다. $r + A$를 $ra$로 보내는 동형사상 $R/A \to aR$(순환 가군과 소멸 아이디얼의 (3))과 준동형의 가군의 (5)의 (i)을 합치면, $f$를 $f(a)$로 보내는 함수 $\theta : \operatorname{ModHom}(aR, N) \to N$은 단사인 $R$-준동형이고 그 상은 $N_a$이다. $h \in \operatorname{ModHom}(R, N)$이면 $\theta(h \circ j) = h(a) = a\,h(1)$이고, 준동형의 가군의 (3)의 (i)에 의해 $h(1)$은 $N$의 모든 원소가 될 수 있으므로 $\theta(\operatorname{Ran} j^*) = aN$이다. $\theta$와 표준 준동형 $N_a \to N_a/aN$의 합성은 전사이고 핵이 $\operatorname{Ran} j^*$이므로 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]에 의해 $\operatorname{Ext}_\varepsilon(N) \cong N_a/aN$이다. $A = \{0\}$이면 $N_a = N$이다.

(ii) 정수 $r$에서 $rm = 0$이면 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (1)에 의해 $r = 0$이다. 몫가군의 (7)의 (ii)에 의해 $\mathbb{Z}/m\mathbb{Z} = \mathbb{Z}_m$이므로 (i)에 의해 $\operatorname{Ext}^1_{\mathbb{Z}}(\mathbb{Z}_m, N) \cong N/mN$이다. $N = \mathbb{Z}$이면 $\mathbb{Z}/m\mathbb{Z} = \mathbb{Z}_m$이다. $N = \mathbb{Z}_n$이면 [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (2)와 (5)에 의해 $\mathbb{Z}_n/m\mathbb{Z}_n \cong \mathbb{Z}_m \otimes_{\mathbb{Z}} \mathbb{Z}_n \cong \mathbb{Z}_{\gcd(m, n)}$이다. $\mathbb{Z}$는 사영 가군이므로 마지막 말은 (6)이다.

(iii) $\operatorname{Ext}^1_{\mathbb{Z}}(G, N)$에 관한 말은 (2)의 (ii)의 마지막 문장에 의해 $G$를 동형인 군으로 바꾸어 확인해도 된다. (4)의 (ii)와 (ii)에 의해 $\operatorname{Ext}^1_{\mathbb{Z}}(G, N)$은 $N/d_1N, \dots, N/d_kN$과 영가군 $r$개의 직합과 동형이고, 가군의 유한 직합의 (9)의 (iii)에 의해 영가군은 빼도 된다. $N = \mathbb{Z}$이면 이것은 $\mathbb{Z}_{d_1} \oplus \cdots \oplus \mathbb{Z}_{d_k}$이다. [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (3)과 (6)에 의해 $G \cong \mathbb{Z}_{c_1} \oplus \cdots \oplus \mathbb{Z}_{c_s} \oplus \mathbb{Z}^{q}$이고 $G_{\mathrm{tor}} \cong \mathbb{Z}_{c_1} \oplus \cdots \oplus \mathbb{Z}_{c_s}$인 자연수의 열 $c_1, \dots, c_s$와 $q \ge 0$이 있으므로, 이 열에 앞의 결과를 쓰면 $\operatorname{Ext}^1_{\mathbb{Z}}(G, \mathbb{Z}) \cong G_{\mathrm{tor}}$이다.

**(8)** (i)이면 (ii): $L$이 유한생성이고 $0 \to K \xrightarrow{j} F \to L \to 0$이 $L$의 유한 자유 표시이며 $f : K \to E$가 $R$-준동형이라 하자. $j$는 $K$에서 $j(K)$로의 동형사상을 주므로, 모든 $a \in K$에서 $f_0(j(a)) = f(a)$인 $R$-준동형 $f_0 : j(K) \to E$가 있다. $F$는 유한생성이므로 바에르 조건과 준동형의 확장의 (4)에 의해 $f_0$의 확장 $h : F \to E$가 있고 $h \circ j = f$이다. 따라서 모든 류가 $0$이다. (ii)이면 (iii): $R/I$는 $1 + I$로 생성된다. (iii)이면 (i): $I$가 아이디얼이고 $f : I \to E$가 $R$-준동형이라 하자. 포함 함수 $j : I \to R$과 표준 준동형이 이루는 $R/I$의 유한 자유 표시에서 $f$의 류가 $0$이므로 $h \circ j = f$인 $h : R \to E$가 있고, 이것이 $f$의 $R$로의 확장이다.

마지막 문장은 [[divisible-module|나눌 수 있는 가군]]의 (2)의 (iii)에 의해 $\mathbb{Q}$와 $\mathbb{Q}/\mathbb{Z}$가 바에르 조건을 만족하기 때문이다.
:::

## 예시와 반례

:::example[표시를 바꾸면 류를 읽는 법이 달라진다]
$M = \mathbb{Z}_5$이고 $N = \mathbb{Z}$라 합시다. $j(x) = 5x$, $p(x) = [x]$, $p'(x) = [2x]$로 두면 $0 \to \mathbb{Z} \xrightarrow{j} \mathbb{Z} \xrightarrow{p} \mathbb{Z}_5 \to 0$과 $0 \to \mathbb{Z} \xrightarrow{j} \mathbb{Z} \xrightarrow{p'} \mathbb{Z}_5 \to 0$은 둘 다 $\mathbb{Z}_5$의 유한 자유 표시입니다. 이것을 $\varepsilon$과 $\varepsilon'$이라 하겠습니다. $j$가 같으므로 $\operatorname{Ext}_\varepsilon(\mathbb{Z})$와 $\operatorname{Ext}_{\varepsilon'}(\mathbb{Z})$는 같은 집합입니다. $f : \mathbb{Z} \to \mathbb{Z}$의 류는 $f(1)$을 $5$로 나눈 나머지로 정해집니다.

그러나 비교 동형사상 $(i_M)^*_{\varepsilon',\varepsilon}$은 항등함수가 아닙니다. 올림 $h : \mathbb{Z} \to \mathbb{Z}$는 $p' \circ h = p$, 곧 $[2h(1)] = [1]$을 만족해야 하므로 $h(1) = 3$으로 둘 수 있습니다. 이때 $h_K(1) = 3$이므로 $[f]_{\varepsilon'}$은 $[3f]_\varepsilon$으로 갑니다. $h(1) = -2$로 두면 $[-2f]_\varepsilon$인데, $3f - (-2f) = 5f = f \circ j$이므로 같은 류입니다. "나머지가 $1$인 류"라는 말은 표시를 밝히지 않으면 뜻이 정해지지 않습니다.
:::

:::example[여섯 항을 모두 계산하기]
$M = \mathbb{Z}_4$이고 $0 \to \mathbb{Z} \xrightarrow{\varphi} \mathbb{Z} \xrightarrow{\psi} \mathbb{Z}_6 \to 0$이 $\varphi(x) = 6x$, $\psi(x) = [x]$인 짧은 완전열이라 합시다. 준동형의 가군의 (5)에 의해 $\operatorname{ModHom}(\mathbb{Z}_4, \mathbb{Z})$는 영가군이고 $\operatorname{ModHom}(\mathbb{Z}_4, \mathbb{Z}_6) \cong \mathbb{Z}_2$입니다. (7)에 의해 $\operatorname{Ext}^1$ 쪽의 세 항은 $\mathbb{Z}_4$, $\mathbb{Z}_4$, $\mathbb{Z}_2$와 동형입니다. 완전열은
$$
\begin{aligned}
0 &\to 0 \to 0 \to \mathbb{Z}_2 \\
&\to \mathbb{Z}_4 \xrightarrow{\ 6\ } \mathbb{Z}_4 \to \mathbb{Z}_2
\end{aligned}
$$
이 되고, $[x]$를 $[6x] = [2x]$로 보내는 준동형의 핵과 여핵이 모두 원소 $2$개인 것과 맞습니다.

연결 준동형도 직접 따라가 봅시다. $g : \mathbb{Z}_4 \to \mathbb{Z}_6$이 $g([1]) = [3]$이고 표시가 $j(x) = 4x$, $p(x) = [x]$이면 $h(1) = 3$으로 둡니다. $h(j(1)) = 12 = \varphi(2)$이므로 $f(1) = 2$이고, $\delta_\varepsilon(g)$는 나머지 $2$의 류입니다.
:::

:::counterexample[오른쪽 끝은 전사가 아닐 수 있다]
$R = \mathbb{Z}_4$, $a = [2]$이고 $M = R/aR$라 합시다. $\operatorname{Ann}_R(a) = \{[0], [2]\} = aR$입니다. $N = R$이면 (7)의 (i)의 $N_a$는 $[2]y = [0]$인 $y$ 전체, 곧 $aR$이고 $\operatorname{Ext}^1_R(R/aR, R)$은 영가군입니다. $N'' = R/aR$이면 $N''_a = N''$이고 $aN'' = \{0\}$이므로 $\operatorname{Ext}^1_R(R/aR, R/aR)$은 원소가 $2$개입니다. 따라서 표준 준동형 $\psi : R \to R/aR$에서 $\operatorname{Ext}_\varepsilon(\psi)$는 전사가 아닙니다. 여기서 핵 $K = aR$는 사영 가군이 아닙니다.

같은 두 아벨군을 $\mathbb{Z}$-가군으로 보면 $\operatorname{Ext}^1_{\mathbb{Z}}(\mathbb{Z}_2, \mathbb{Z}_4) \cong \mathbb{Z}_2$입니다. Tor₁에서처럼 어느 환 위의 가군인지에 따라 답이 다릅니다.
:::

:::counterexample[$F$에 아무 가군이나 쓰면 안 된다]
$0 \to \{0\} \to \mathbb{Z}_2 \to \mathbb{Z}_2 \to 0$도 짧은 완전열이지만 가운데의 $\mathbb{Z}_2$에는 $\mathbb{Z}$-가군으로서 기저가 없습니다. 이 열로 여핵을 만들면 $\operatorname{ModHom}(\{0\}, \mathbb{Z})$의 몫이므로 영가군입니다. 그러나 $\operatorname{Ext}^1_{\mathbb{Z}}(\mathbb{Z}_2, \mathbb{Z}) \cong \mathbb{Z}_2$입니다. (2)의 증명에서 올림 $h$가 있다는 것에 $F$의 기저를 썼습니다.
:::

## 확인 질문

:::check[$\operatorname{Ext}^1_R(M, N)$이 영가군인 $N$이 하나 있으면 $M$은 사영 가군인가?]
아닙니다. (7)의 (ii)에 의해 $\operatorname{Ext}^1_{\mathbb{Z}}(\mathbb{Z}_2, \mathbb{Z}_3) \cong \mathbb{Z}_1$이고 영가군이지만 $\mathbb{Z}_2$는 사영 가군이 아닙니다. (6)의 (ii)는 모든 $N$을 살핍니다. 다만 표시 $\varepsilon$ 하나를 잡으면 $N = K$에서 류 $[i_K]_\varepsilon$ 하나만 보아도 됩니다.
:::

:::check[$R$가 체이면 $\operatorname{Ext}^1_R(M, N)$은?]
늘 영가군입니다. 유한생성 $R$-가군, 곧 유한차원 벡터공간에는 길이가 유한한 기저가 있어서 사영 가군이므로 (6)에 의해 그렇습니다. 부분공간에서 정한 선형사상은 전체로 넓혀진다는 말과 같습니다.
:::
