"use client";

import { createAuroraGradient } from "@/lib/gradient-generator";
import {
  Cloud,
  ContentCopy,
  ContentCut,
  ContentPaste,
} from "@mui/icons-material";
import {
  Box,
  MenuList,
  Button,
  Card,
  CardActions,
  CardContent,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Skeleton,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Chip,
  CardActionArea,
  CardMedia,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { DropdownMenuExample } from "./components/dropdown-menu-example";
import { Article, useTest } from "./hooks/use-test";
import { ArticleFromTs, useArticlesFormTs } from "./hooks/use-articles-from-ts";
import AddIcon from "@mui/icons-material/Add";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import {
  createArticleFormSchema,
  CreateArticleFormSchema,
} from "./schemas/create-form-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSnackbar } from "notistack";
import { useCreateArticle } from "./hooks/use-create-article";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import { DataGrid, GridColDef } from "@mui/x-data-grid";

const bull = (
  <Box
    component="span"
    sx={{ display: "inline-block", mx: "2px", transform: "scale(0.8)" }}
  >
    •
  </Box>
);

type CreateArticleFormValues = {
  title: string;
  content: string;
  isActive: boolean;
};

export default function TestPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { enqueueSnackbar } = useSnackbar();

  const { data: articles, isLoading: isLoadingArticles } = useTest();
  const { data: articlesFromTs, isLoading: isLoadingArticlesFromTs } =
    useArticlesFormTs();

  const [createArticleOpenModal, setCreateArticleOpenModal] = useState(false);
  const [localStorageData, setLocalStorageData] = useState<{
    name: string;
    age: number;
    isActive: boolean;
    createdAt: string;
  } | null>(null);

  useEffect(() => {
    const raw = window.localStorage.getItem("test-page-click-me");
    if (!raw) return;
    try {
      setLocalStorageData(JSON.parse(raw));
    } catch {
      setLocalStorageData(null);
    }
  }, []);

  const createMutation = useCreateArticle();

  const form = useForm<CreateArticleFormSchema>({
    resolver: zodResolver(createArticleFormSchema),
    defaultValues: {
      content: "",
      title: "",
      isActive: false,
    },
  });

  const createArticle = (values: CreateArticleFormValues) => {
    createMutation.mutate(values, {
      onSuccess: () => {
        form.reset();
        setCreateArticleOpenModal(false);
      },
    });
  };

  const testPageTitle = "سلام به دنیا!";

  const handleOk = () => {
    enqueueSnackbar({ message: "سلام", variant: "success" });
  };

  const columns: GridColDef<ArticleFromTs>[] = useMemo(() => {
    return [
      {
        field: "title",
        headerName: "عنوان",
        flex: 1,
        minWidth: 140,
        valueGetter: (_v, row) => String(row.title).toUpperCase(),
      },
      {
        field: "content",
        headerName: "محتوا",
        flex: 1,
        minWidth: 160,
      },
      {
        field: "isActive",
        headerName: "وضعیت",
        width: 110,
        minWidth: 100,
        renderCell: (params) => (
          <Chip
            size="small"
            label={params.value ? "فعال" : "غیرفعال"}
            color={params.value ? "success" : "default"}
          />
        ),
      },
      {
        field: "createdAt",
        headerName: "تاریخ ایجاد",
        flex: 1,
        minWidth: 140,
        valueGetter: (_v, row) => row.createdAt,
      },
      // {
      //   field: "fixedFeePerUnit",
      //   headerName: "ثابت واحد",
      //   width: 140,
      //   valueGetter: (_v, row) => formatMoney(row.fixedFeePerUnit),
      // },
      // {
      //   field: "unitCount",
      //   headerName: "واحدها",
      //   width: 100,
      //   valueGetter: (_v, row) => row.unitCount ?? "—",
      // },
      // {
      //   field: "isActive",
      //   headerName: "وضعیت",
      //   width: 110,
      //   renderCell: (params) => (
      //     <Chip
      //       size="small"
      //       label={params.value ? "فعال" : "غیرفعال"}
      //       color={params.value ? "success" : "default"}
      //     />
      //   ),
      // },
    ];
  }, []);

  const handleClickMe = () => {
    enqueueSnackbar({ message: "سلام", variant: "success" });
    localStorage.setItem(
      "test-page-click-me",
      JSON.stringify({
        name: "HelloWorld",
        age: 22,
        isActive: true,
        createdAt: new Date().toISOString(),
      }),
    );
    setLocalStorageData(
      JSON.parse(localStorage.getItem("test-page-click-me") ?? "{}"),
    );
  };

  return (
    <Stack spacing={{ xs: 1.5, sm: 2 }} sx={{ minWidth: 0, width: "100%" }}>
      <Box>
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: "1.25rem", sm: "1.5rem" },
            fontWeight: 500,
            mb: 1,
            wordBreak: "break-word",
          }}
        >
          {testPageTitle}
        </Typography>
        <Typography sx={{ wordBreak: "break-word" }}>
          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
          از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و
          سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز{" "}
        </Typography>
        <Typography
          variant="caption"
          color="secondary"
          sx={{ display: "block" }}
        >
          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
          از طراحان گرافیک است
        </Typography>
      </Box>

      <Divider variant="middle" />

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 1.5, sm: 3 }}
        sx={{ alignItems: { xs: "stretch", sm: "center" }, minWidth: 0 }}
      >
        <Button
          variant="contained"
          color="info"
          onClick={handleClickMe}
          sx={{ width: { xs: "100%", sm: "auto" }, flexShrink: 0 }}
        >
          کلیک بکن
        </Button>

        <Stack
          spacing={{ xs: 0.5, sm: 3 }}
          direction={{ xs: "column", sm: "row-reverse" }}
          sx={{
            alignItems: { xs: "flex-start", sm: "center" },
            minWidth: 0,
            flexWrap: "wrap",
          }}
        >
          <Typography sx={{ wordBreak: "break-word" }}>
            {localStorageData?.name}
          </Typography>
          <Typography>{localStorageData?.age}</Typography>
          <Typography sx={{ wordBreak: "break-all" }}>
            {localStorageData?.createdAt}
          </Typography>
        </Stack>
      </Stack>

      <Stack>
        <Grid container spacing={2.5}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Grid key={i} size={{ xs: 12, sm: 6, md: 4, lg: 4, xl: 2 }}>
              <Card>
                <CardActionArea>
                  <CardMedia
                    component="img"
                    height="140"
                    image="https://mui.com/static/images/cards/contemplative-reptile.jpg"
                    alt="green iguana"
                  />
                  <CardContent>
                    <Typography
                      gutterBottom
                      variant="h2"
                      sx={{ fontSize: "1.2rem", fontWeight: 400 }}
                      component="div"
                    >
                      لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary" }}
                    >
                      لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ
                      و با استفادون و سطرآنچنان که لازم است و برای شرایط فعلی
                      تکنولوژی مورد نیاز...
                    </Typography>
                  </CardContent>
                </CardActionArea>
                <CardActions>
                  <Button size="small" color="primary">
                    ادامه ...
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Stack>

      <Divider variant="middle" />

      <Box
        sx={[
          {
            background: createAuroraGradient(
              "rgba(77, 163, 255, 0.18)",
              "rgba(147, 197, 253, 0.25)",
              "#F8FAFC",
            ),
            padding: { xs: 1.5, sm: 3 },
            borderRadius: 2,
            minWidth: 0,
          },
          (theme) =>
            theme.applyStyles("dark", {
              background: createAuroraGradient(
                "rgba(77, 163, 255, 0.35)",
                "rgba(11, 107, 203, 0.25)",
                "#0A0F18",
              ),
            }),
        ]}
      >
        <Grid container spacing={2}>
          {isLoadingArticles
            ? Array.from({ length: 3 }).map((_, i) => (
                <Grid
                  key={`skeleton-${i}`}
                  size={{ xs: 12, sm: 6, md: 4, lg: 4 }}
                >
                  <Card
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <CardContent>
                      <Skeleton variant="rounded" height={200} />
                      <Skeleton variant="text" width="60%" sx={{ mt: 1 }} />
                      <Skeleton variant="text" width="90%" />
                      <Skeleton variant="text" width="40%" />
                    </CardContent>
                    <CardActions sx={{ mt: "auto", p: 2 }}>
                      <Skeleton variant="rectangular" width={100} height={36} />
                    </CardActions>
                  </Card>
                </Grid>
              ))
            : articles?.map((article) => (
                <Grid key={article.id} size={{ xs: 12, sm: 6, md: 4, lg: 4 }}>
                  <Card
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography
                        gutterBottom
                        sx={{ color: "text.secondary", fontSize: 14 }}
                      >
                        {"دسته‌بندی"}
                      </Typography>
                      <Typography variant="h5" component="div" sx={{ mb: 1 }}>
                        {article.title}
                      </Typography>
                      <Typography sx={{ color: "text.secondary", mb: 1.5 }}>
                        {article.author_name}
                      </Typography>
                      <Typography variant="body2" color="text.primary">
                        {article.excerpt}
                        {/* {article. && (
                          <>
                            <br />
                            <Typography
                              component="span"
                              sx={{
                                fontStyle: "italic",
                                mt: 1,
                                display: "block",
                              }}
                            >
                              "{article.quote}"
                            </Typography>
                          </>
                        )} */}
                      </Typography>
                    </CardContent>
                    <CardActions>
                      <Button size="small">بیشتر بخوانید</Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
        </Grid>
      </Box>

      <Box
        sx={[
          {
            minHeight: { xs: "auto", sm: 300 },
            borderRadius: 3,
            p: { xs: 1.5, sm: 3 },
            minWidth: 0,

            // Light Mode
            background: createAuroraGradient(
              "rgba(59, 130, 246, 0.18)",
              "rgba(168, 85, 247, 0.15)",
              "#F8FAFC",
            ),
          },
          (theme) =>
            theme.applyStyles("dark", {
              // Dark Mode
              background: createAuroraGradient(
                "rgba(59, 130, 246, 0.35)",
                "rgba(168, 85, 247, 0.3)",
                "#0F172A",
              ),
            }),
        ]}
      >
        <Stack
          direction="row"
          sx={{
            justifyContent: { xs: "stretch", sm: "flex-end" },
            mb: 2,
          }}
        >
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            onClick={() => setCreateArticleOpenModal((prev) => !prev)}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            ساخت مقاله با fastify
          </Button>
        </Stack>
        <Grid container spacing={2}>
          {isLoadingArticles
            ? Array.from({ length: 3 }).map((_, i) => (
                <Grid
                  key={`skeleton-${i}`}
                  size={{ xs: 12, sm: 6, md: 4, lg: 4 }}
                >
                  <Card
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <CardContent>
                      <Skeleton variant="rounded" height={200} />
                      <Skeleton variant="text" width="60%" sx={{ mt: 1 }} />
                      <Skeleton variant="text" width="90%" />
                      <Skeleton variant="text" width="40%" />
                    </CardContent>
                    <CardActions sx={{ mt: "auto", p: 2 }}>
                      <Skeleton variant="rectangular" width={100} height={36} />
                    </CardActions>
                  </Card>
                </Grid>
              ))
            : articlesFromTs?.articles?.map((article) => (
                <Grid key={article.id} size={{ xs: 12, sm: 6, md: 4, lg: 4 }}>
                  <Card>
                    <CardContent>
                      <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={1}
                        sx={{
                          justifyContent: "space-between",
                          alignItems: { xs: "stretch", sm: "flex-start" },
                          minWidth: 0,
                        }}
                      >
                        <Stack sx={{ minWidth: 0 }}>
                          <Typography
                            variant="h6"
                            sx={{ wordBreak: "break-word" }}
                          >
                            {article.title}
                          </Typography>
                          <Typography
                            variant="subtitle2"
                            sx={{ wordBreak: "break-word" }}
                          >
                            {article.content}
                          </Typography>
                        </Stack>
                        <Button
                          endIcon={<KeyboardArrowLeftIcon />}
                          onClick={handleOk}
                          sx={{
                            alignSelf: { xs: "stretch", sm: "flex-start" },
                            flexShrink: 0,
                          }}
                        >
                          click me
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
        </Grid>
      </Box>

      <Box sx={{ minWidth: 0 }}>
        <Paper sx={{ width: { xs: "100%", sm: 320 }, maxWidth: "100%" }}>
          <MenuList>
            <MenuItem>
              <ListItemIcon>
                <ContentCut fontSize="small" />
              </ListItemIcon>
              <ListItemText>Cut</ListItemText>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                ⌘X
              </Typography>
            </MenuItem>
            <MenuItem>
              <ListItemIcon>
                <ContentCopy fontSize="small" />
              </ListItemIcon>
              <ListItemText>Copy</ListItemText>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                ⌘C
              </Typography>
            </MenuItem>
            <MenuItem>
              <ListItemIcon>
                <ContentPaste fontSize="small" />
              </ListItemIcon>
              <ListItemText>Paste</ListItemText>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                ⌘V
              </Typography>
            </MenuItem>
            <Divider />
            <MenuItem>
              <ListItemIcon>
                <Cloud fontSize="small" />
              </ListItemIcon>
              <ListItemText>Web Clipboard</ListItemText>
            </MenuItem>
          </MenuList>
        </Paper>
      </Box>

      <DropdownMenuExample />

      <Box sx={{ pb: { xs: 4, sm: 10 } }} />

      <Box>
        <Typography
          variant="h2"
          sx={{ fontSize: { xs: "1.5rem", sm: "2rem" } }}
        >
          Tooltip
        </Typography>
        <Tooltip title="This is tooltip">
          <Button variant="contained" color="primary">
            Tooltip
          </Button>
        </Tooltip>
      </Box>

      <Box
        sx={{
          height: (articlesFromTs?.articles ?? []).length >= 10 ? 680 : 380,
          width: "100%",
          minWidth: 0,
          overflowX: "auto",
        }}
      >
        <DataGrid
          rows={articlesFromTs?.articles ?? []}
          columns={columns}
          loading={isLoadingArticlesFromTs}
          getRowId={(row) => row.id}
          pageSizeOptions={[5, 10]}
          initialState={{
            pagination: {
              paginationModel: { pageSize: isMobile ? 5 : 10, page: 0 },
            },
          }}
          disableRowSelectionOnClick
          density={isMobile ? "compact" : "standard"}
          columnVisibilityModel={
            isMobile ? { content: false, createdAt: false } : undefined
          }
          sx={{
            minWidth: 0,
            "& .MuiDataGrid-cell": { whiteSpace: "nowrap" },
          }}
        />
      </Box>

      <Divider variant="middle" />

      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{
          alignItems: "center",
          justifyContent: "center",
          gap: 1,
          pb: { xs: 4, sm: 10 },
          textAlign: { xs: "center", sm: "start" },
        }}
      >
        <AddIcon sx={{ display: { xs: "none", sm: "block" } }} />
        <Typography sx={{ wordBreak: "break-word", minWidth: 0 }}>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Reiciendis
          ea cupiditate, velit suscipit fugiat at, fugit adipisci voluptates
          quis beatae corporis ex nisi amet, commodi tenetur iure. Corporis,
          atque impedit!
        </Typography>
        <AddIcon sx={{ display: { xs: "none", sm: "block" } }} />
      </Stack>

      <Stack>
        <Typography variant="caption">Hello world</Typography>
      </Stack>

      <Divider variant="middle" />

      <Box>
        <Typography>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem,
          distinctio quam reiciendis molestiae soluta sequi veritatis tempore
          dignissimos enim culpa voluptatum incidunt id a consequatur officia,
          odio quis voluptas delectus?
        </Typography>

        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{
            mt: 4,
            flexWrap: "wrap",
            "& > .MuiButton-root": {
              width: { xs: "100%", sm: "auto" },
            },
          }}
        >
          <Button variant="contained" color="primary">
            Hello world
          </Button>
          <Button variant="contained" color="error">
            Hello world
          </Button>
          <Button variant="contained" color="warning">
            Hello world
          </Button>
          <Button variant="contained" color="info">
            Hello world
          </Button>
          <Button variant="contained" color="success">
            Hello world
          </Button>
          <Button variant="contained" color="secondary">
            Hello world
          </Button>
          <Button variant="contained" color="inherit">
            Hello world
          </Button>
          <Button variant="outlined" color="primary">
            Hello world
          </Button>
          <Button variant="text" color="inherit">
            Hello world
          </Button>
          <Button variant="outlined" color="success">
            Hello world
          </Button>
        </Stack>
      </Box>

      <Divider variant="middle" sx={{ py: 4 }} />

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6">لورم ایپسوم متن ساختگی </Typography>
              <Typography variant="body1">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                استفاده از طراحان گرافیک است
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6">لورم ایپسوم متن ساختگی </Typography>
              <Typography variant="body1">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                استفاده از طراحان گرافیک است
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Divider variant="middle" sx={{ py: 4 }} />

      <Dialog
        open={createArticleOpenModal}
        onClose={() => setCreateArticleOpenModal(false)}
        fullWidth
        maxWidth="sm"
        fullScreen={isMobile}
      >
        <DialogTitle>ایجاد مقاله برای fastify</DialogTitle>
        <DialogContent>
          <Stack
            component="form"
            id="article-create-form"
            spacing={2}
            sx={{ mt: 1 }}
            onSubmit={form.handleSubmit((values) => createArticle(values))}
          >
            <TextField
              label="عنوان مقاله"
              fullWidth
              autoFocus
              error={Boolean(form.formState.errors.title)}
              helperText={form.formState.errors.title?.message}
              {...form.register("title")}
            />
            <TextField
              label="محتوا و توضیحات"
              fullWidth
              multiline
              minRows={3}
              error={Boolean(form.formState.errors.content)}
              helperText={form.formState.errors.content?.message}
              {...form.register("content")}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setCreateArticleOpenModal(false)}>
            انصراف
          </Button>
          <Button
            type="submit"
            form="article-create-form"
            variant="contained"
            disabled={createMutation.isPending}
          >
            {createMutation.isPending ? "در حال ایجاد..." : "ایجاد"}
            ساخت
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
